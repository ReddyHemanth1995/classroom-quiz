import asyncio
import sys
import os
from app.database import init_db, async_session_maker
from app.models import User
from app.auth import get_password_hash

async def seed_users():
    await init_db()
    
    async with async_session_maker() as session:
        # Check if student exists
        student_email = "student@test.com"
        instructor_emails = ["teacher@test.com", "s.jenkins@academy.edu"]
        password = "password"
        
        from sqlalchemy import select
        
        # Seed Student
        result = await session.execute(select(User).where(User.email == student_email))
        student = result.scalar_one_or_none()
        
        if not student:
            print(f"Creating student: {student_email}")
            new_student = User(
                email=student_email,
                password_hash=get_password_hash(password),
                role="student"
            )
            session.add(new_student)
        else:
            print(f"Updating student password: {student_email}")
            student.password_hash = get_password_hash(password)
            
        # Seed Instructors
        for instructor_email in instructor_emails:
            result = await session.execute(select(User).where(User.email == instructor_email))
            instructor = result.scalar_one_or_none()
            
            if not instructor:
                print(f"Creating instructor: {instructor_email}")
                new_instructor = User(
                    email=instructor_email,
                    password_hash=get_password_hash(password),
                    role="instructor"
                )
                session.add(new_instructor)
            else:
                print(f"Updating instructor password: {instructor_email}")
                instructor.password_hash = get_password_hash(password)

        await session.commit()
        print("Seeding completed.")

if __name__ == "__main__":
    # Add the current directory to sys.path so we can import app
    sys.path.append(os.getcwd())
    asyncio.run(seed_users())
