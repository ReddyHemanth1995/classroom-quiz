import io
import os
import base64
import secrets
import string
from datetime import datetime
from typing import List, Optional

import qrcode
from dotenv import load_dotenv
load_dotenv()
from fastapi import FastAPI, Depends, HTTPException, WebSocket, WebSocketDisconnect, status, Form
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy.orm import selectinload

from app.database import init_db, get_db
from app.models import User, Quiz, Question, QuizAttempt, LiveSession, UserRole, SessionState
from app.auth import (
    get_password_hash, verify_password, create_access_token,
    get_current_user, require_instructor, require_student,
    ACCESS_TOKEN_EXPIRE_MINUTES, SECRET_KEY, ALGORITHM
)
from app.ai_service import generate_mcq_questions, generate_fun_fact
from app.websocket_manager import manager

from jose import jwt, JWTError

app = FastAPI(title="Classroom Quiz API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # adjust if you host frontend elsewhere
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def on_startup():
    await init_db()


# --------------------------
# Helper utilities
# --------------------------
def generate_pin():
    """Generate 6-digit PIN"""
    return ''.join(secrets.choice(string.digits) for _ in range(6))


def generate_join_token():
    """Generate URL-safe token"""
    return secrets.token_urlsafe(16)


# ==================== AUTH ROUTES ====================

@app.post("/api/auth/register")
async def register(email: str = Form(...), password: str = Form(...), role: str = Form(...), db: AsyncSession = Depends(get_db)):
    if role not in [UserRole.INSTRUCTOR.value, UserRole.STUDENT.value, UserRole.INSTRUCTOR, UserRole.STUDENT]:
        raise HTTPException(status_code=400, detail="Invalid role")

    result = await db.execute(select(User).where(User.email == email))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        email=email,
        password_hash=get_password_hash(password),
        role=role
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)

    return {"message": "User created", "id": user.id}


@app.post("/api/auth/login")
async def login(email: str = Form(...), password: str = Form(...), db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == email))
    user = result.scalar_one_or_none()

    if not user or not verify_password(password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token(
        data={"sub": user.id, "role": user.role, "email": user.email},
        expires_delta=None  # create_access_token defaults expiry if None
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "role": user.role,
        "email": user.email
    }


@app.get("/api/auth/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    return current_user


@app.get("/api/fun-fact")
async def get_fun_fact(topic: str = "science", db: AsyncSession = Depends(get_db)):
    # Optional: Could require authentication here if desired, but user didn't specify strict auth for facts
    fact = await generate_fun_fact(topic)
    return fact


# ==================== QUIZ ROUTES (Instructor) ====================

@app.post("/api/quizzes/generate")
async def generate_quiz(
    title: str = Form(...),
    topic: str = Form(...),
    subject: str = Form("General"),
    difficulty: str = Form("medium"),
    num_questions: int = Form(10),
    time_limit_minutes: int = Form(15),
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    questions_data = await generate_mcq_questions(topic, subject, difficulty, num_questions)

    if not questions_data:
        raise HTTPException(status_code=500, detail="Failed to generate questions")

    quiz = Quiz(
        title=title,
        instructor_id=current_user["id"],
        ai_topic=topic,
        ai_subject=subject,
        ai_difficulty=difficulty,
        time_limit_seconds=time_limit_minutes * 60,
        num_questions_target=num_questions,
        status="draft"
    )
    db.add(quiz)
    await db.flush()

    for q_data in questions_data:
        question = Question(
            quiz_id=quiz.id,
            text=q_data["text"],
            options=q_data["options"],
            correct_index=q_data["correct_index"]
        )
        db.add(question)

    await db.commit()

    result = await db.execute(
        select(Quiz).where(Quiz.id == quiz.id).options(selectinload(Quiz.questions))
    )
    quiz = result.scalar_one()

    return {
        "quiz_id": quiz.id,
        "title": quiz.title,
        "questions": [{"id": q.id, "text": q.text, "options": q.options, "correct_index": q.correct_index} for q in quiz.questions]
    }


@app.post("/api/quizzes/{quiz_id}/regenerate-question")
async def regenerate_question(
    quiz_id: str,

    question_id: str = Form(...),
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Quiz).where(Quiz.id == quiz_id, Quiz.instructor_id == current_user["id"])
    )
    quiz = result.scalar_one_or_none()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

    new_questions = await generate_mcq_questions(quiz.ai_topic, quiz.ai_subject, quiz.ai_difficulty, 1)
    if not new_questions:
        raise HTTPException(status_code=500, detail="Generation failed")

    result = await db.execute(
        select(Question).where(Question.id == question_id, Question.quiz_id == quiz_id)
    )
    old_question = result.scalar_one_or_none()
    if old_question:
        await db.delete(old_question)

    q_data = new_questions[0]
    new_q = Question(
        quiz_id=quiz_id,
        text=q_data["text"],
        options=q_data["options"],
        correct_index=q_data["correct_index"],
        ai_regenerated=True
    )
    db.add(new_q)
    await db.commit()
    await db.refresh(new_q)

    return {"id": new_q.id, "text": new_q.text, "options": new_q.options, "correct_index": new_q.correct_index}


@app.patch("/api/quizzes/{quiz_id}/release-results")
async def release_results(
    quiz_id: str,
    release: bool,
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Quiz).where(Quiz.id == quiz_id, Quiz.instructor_id == current_user["id"])
    )
    quiz = result.scalar_one_or_none()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

    quiz.results_released = release
    await db.commit()

    return {"released": release}


@app.get("/api/instructor/quizzes")
async def get_instructor_quizzes(
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Quiz).where(Quiz.instructor_id == current_user["id"])
        .options(selectinload(Quiz.questions))
        .order_by(Quiz.created_at.desc())
    )
    quizzes = result.scalars().all()

    return [{
        "id": q.id,
        "title": q.title,
        "status": q.status,
        "results_released": q.results_released,
        "question_count": len(q.questions),
        "created_at": q.created_at.isoformat()
    } for q in quizzes]


# ==================== STUDENT ROUTES ====================

@app.get("/api/student/quizzes")
async def get_available_quizzes(
    current_user: dict = Depends(require_student),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Quiz).where(Quiz.status == "published")
        .options(selectinload(Quiz.questions))
    )
    quizzes = result.scalars().all()

    return [{
        "id": q.id,
        "title": q.title,
        "question_count": len(q.questions),
        "time_limit_minutes": q.time_limit_seconds // 60
    } for q in quizzes]


@app.post("/api/quizzes/{quiz_id}/attempt")
async def submit_attempt(
    quiz_id: str,
    answers: dict,  # {question_id: selected_index}
    current_user: dict = Depends(require_student),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Quiz).where(Quiz.id == quiz_id).options(selectinload(Quiz.questions))
    )
    quiz = result.scalar_one_or_none()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

    score = 0
    for question in quiz.questions:
        student_answer = answers.get(question.id)
        if student_answer is not None and student_answer == question.correct_index:
            score += 1

    attempt = QuizAttempt(
        quiz_id=quiz_id,
        student_id=current_user["id"],
        score=score,
        answers=answers
    )
    db.add(attempt)
    await db.commit()
    await db.refresh(attempt)

    return {
        "attempt_id": attempt.id,
        "score": score,
        "total": len(quiz.questions),
        "results_released": quiz.results_released
    }


@app.get("/api/attempts/{attempt_id}")
async def get_attempt_results(
    attempt_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(QuizAttempt).where(QuizAttempt.id == attempt_id)
        .options(selectinload(QuizAttempt.quiz).selectinload(Quiz.questions))
    )
    attempt = result.scalar_one_or_none()
    if not attempt:
        raise HTTPException(status_code=404, detail="Attempt not found")

    if current_user["role"] == "student" and attempt.student_id != current_user["id"]:
        raise HTTPException(status_code=403, detail="Access denied")

    quiz = attempt.quiz

    if current_user["role"] == "student" and not quiz.results_released:
        return {
            "score": attempt.score,
            "total": len(quiz.questions),
            "status": "pending_release",
            "message": "Results not yet released by instructor"
        }

    return {
        "score": attempt.score,
        "total": len(quiz.questions),
        "answers": attempt.answers,
        "questions": [{
            "id": q.id,
            "text": q.text,
            "options": q.options,
            "correct_index": q.correct_index,
            "your_answer": attempt.answers.get(q.id)
        } for q in quiz.questions],
        "results_released": quiz.results_released
    }


# ==================== LIVE SESSION ROUTES ====================

@app.post("/api/sessions")
async def create_session(
    quiz_id: str = Form(...),
    time_limit_minutes: Optional[int] = Form(None),
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(Quiz).where(Quiz.id == quiz_id, Quiz.instructor_id == current_user["id"])
    )
    quiz = result.scalar_one_or_none()
    if not quiz:
        raise HTTPException(status_code=404, detail="Quiz not found")

    # Generate unique PIN
    max_attempts = 10
    pin = None
    for _ in range(max_attempts):
        candidate = generate_pin()
        existing = await db.execute(select(LiveSession).where(LiveSession.pin == candidate))
        if not existing.scalar_one_or_none():
            pin = candidate
            break
    if pin is None:
        raise HTTPException(status_code=500, detail="Failed to generate unique PIN")

    join_token = generate_join_token()
    time_limit = (time_limit_minutes * 60) if time_limit_minutes else quiz.time_limit_seconds

    session = LiveSession(
        pin=pin,
        state=SessionState.LOBBY.value,
        join_token=join_token,
        time_limit_seconds=time_limit,
        instructor_id=current_user['id'],
        quiz_id=quiz_id,
    )
    db.add(session)
    await db.commit()
    await db.refresh(session)

    # QR code (frontend expects a data URI or URL)
    join_url = f'http://localhost:5173/join?pin={pin}'
    qr_img = qrcode.make(join_url)
    buf = io.BytesIO()
    qr_img.save(buf, format='PNG')
    b64 = base64.b64encode(buf.getvalue()).decode('ascii')
    qr_data_uri = f'data:image/png;base64,{b64}'

    return {
        'session_id': session.id,
        'pin': session.pin,
        'join_token': session.join_token,
        'time_limit_seconds': session.time_limit_seconds,
        'qr_code': qr_data_uri,
        'state': session.state
    }


@app.get("/api/sessions/{pin}")
async def get_session_by_pin(
    pin: str,
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(
        select(LiveSession).where(LiveSession.pin == pin)
        .options(selectinload(LiveSession.quiz).selectinload(Quiz.questions))
    )
    session = result.scalar_one_or_none()
    if not session or session.state == SessionState.ENDED.value:
        raise HTTPException(status_code=404, detail="Session not found or ended")

    return {
        'session_id': session.id,
        'pin': session.pin,
        'state': session.state,
        'instructor': session.instructor_id,
        'participant_count': manager.get_participant_count(session.id),
        'quiz_title': session.quiz.title,
        'question_count': len(session.quiz.questions),
        'quiz_id': session.quiz_id
    }


@app.post("/api/sessions/{session_id}/start")
async def start_session(
    session_id: str,
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(LiveSession).where(LiveSession.id == session_id))
    session = result.scalar_one_or_none()

    if not session or session.instructor_id != current_user['id']:
        raise HTTPException(status_code=404, detail="Session not found")

    if session.state != SessionState.LOBBY.value:
        raise HTTPException(status_code=400, detail="Session already started or ended")

    session.state = SessionState.ACTIVE.value
    session.started_at = datetime.utcnow()
    await db.commit()

    await manager.start_quiz(session_id)

    return {'status': 'started', 'session_id': session_id}


@app.post("/api/sessions/{session_id}/end")
async def end_session(
    session_id: str,
    current_user: dict = Depends(require_instructor),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(LiveSession).where(LiveSession.id == session_id))
    session = result.scalar_one_or_none()

    if not session or session.instructor_id != current_user['id']:
        raise HTTPException(status_code=404, detail='Session not found')

    session.state = SessionState.ENDED.value
    session.ended_at = datetime.utcnow()
    await db.commit()

    await manager.end_quiz(session_id)

    return {'status': 'ended'}


# ==================== WEBSOCKET ====================
@app.websocket('/ws/session/{session_id}')
async def websocket_endpoint(websocket: WebSocket, session_id: str, token: Optional[str] = None, db: AsyncSession = Depends(get_db)):
    await websocket.accept()
    if not token:
        await websocket.send_json({'type': 'error', 'message': 'Missing token'})
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get('sub')
        user_role = payload.get('role')
        user_email = payload.get('email')
        if not user_id or not user_role:
            raise JWTError('Invalid token payload')
    except JWTError:
        await websocket.send_json({'type': 'error', 'message': 'Invalid token'})
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    result = await db.execute(select(LiveSession).where(LiveSession.id == session_id))
    session = result.scalar_one_or_none()
    if not session:
        await websocket.send_json({'type': 'error', 'message': 'Session not found'})
        await websocket.close(code=status.WS_1008_POLICY_VIOLATION)
        return

    participant = {
        'id': user_id,
        'role': user_role,
        'email': user_email,
        'joined_at': datetime.utcnow().isoformat()
    }

    try:
        await manager.connect(websocket, session_id, participant)
        while True:
            data = await websocket.receive_json()
            mtype = data.get('type')
            if mtype == 'join':
                part = data.get('participant', {})
                manager.participants[session_id] = [p for p in manager.participants.get(session_id, []) if p.get('id') != participant.get('id')]
                new_p = {
                    'id': part.get('id', participant.get('id')),
                    'name': part.get('name', participant.get('email'))
                }
                manager.participants[session_id].append(new_p)
                await manager.broadcast_participant_count(session_id)
            elif mtype == 'answer':
                await manager.broadcast(session_id, {'type': 'answer', 'payload': data.get('payload')})
            elif mtype == 'start_quiz':
                await manager.start_quiz(session_id)
            elif mtype == 'end_quiz':
                await manager.end_quiz(session_id)
            else:
                await manager.broadcast(session_id, {'type': 'message', 'payload': data})
    except WebSocketDisconnect:
        manager.disconnect(websocket, session_id, participant.get('id'))
        await manager.broadcast_participant_count(session_id)


if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='0.0.0.0', port=8000)
