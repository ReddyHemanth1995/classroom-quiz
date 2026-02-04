from sqlalchemy import Column, String, Boolean, Integer, ForeignKey, JSON, DateTime
from sqlalchemy.orm import relationship
from .database import Base
import uuid
from datetime import datetime
import enum

class UserRole(str, enum.Enum):
    INSTRUCTOR = 'instructor'
    STUDENT = 'student'

class SessionState(str, enum.Enum):
    LOBBY = 'lobby'
    ACTIVE = 'active'
    ENDED = 'ended'

class User(Base):
    __tablename__ = 'users'
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    quizzes = relationship('Quiz', back_populates='instructor')
    attempts = relationship('QuizAttempt', back_populates='student')
    sessions = relationship('LiveSession', back_populates='instructor')

class Quiz(Base):
    __tablename__ = 'quizzes'
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    instructor_id = Column(String, ForeignKey('users.id'), nullable=False)
    
    ai_topic = Column(String, nullable=False)
    ai_subject = Column(String)
    ai_difficulty = Column(String)
    ai_model = Column(String, default='groq-llama3')
    
    time_limit_seconds = Column(Integer, default=900)
    num_questions_target = Column(Integer)
    status = Column(String, default='draft')
    results_released = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    instructor = relationship('User', back_populates='quizzes')
    questions = relationship('Question', back_populates='quiz', cascade='all, delete-orphan')
    attempts = relationship('QuizAttempt', back_populates='quiz')

class Question(Base):
    __tablename__ = 'questions'
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    quiz_id = Column(String, ForeignKey('quizzes.id'), nullable=False)
    text = Column(String, nullable=False)
    options = Column(JSON, nullable=False)
    correct_index = Column(Integer, nullable=False)
    ai_regenerated = Column(Boolean, default=False)
    
    quiz = relationship('Quiz', back_populates='questions')

class QuizAttempt(Base):
    __tablename__ = 'quiz_attempts'
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    quiz_id = Column(String, ForeignKey('quizzes.id'), nullable=False)
    student_id = Column(String, ForeignKey('users.id'), nullable=False)
    score = Column(Integer)
    answers = Column(JSON)
    completed_at = Column(DateTime, default=datetime.utcnow)
    
    quiz = relationship('Quiz', back_populates='attempts')
    student = relationship('User', back_populates='attempts')

class LiveSession(Base):
    __tablename__ = 'live_sessions'
    
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    pin = Column(String, unique=True, nullable=False, index=True)
    state = Column(String, default=SessionState.LOBBY.value)
    join_token = Column(String, unique=True, nullable=False)
    time_limit_seconds = Column(Integer, default=900)
    instructor_id = Column(String, ForeignKey('users.id'), nullable=False)
    quiz_id = Column(String, ForeignKey('quizzes.id'), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    started_at = Column(DateTime, nullable=True)
    ended_at = Column(DateTime, nullable=True)
    
    instructor = relationship('User', back_populates='sessions')
    quiz = relationship('Quiz')
