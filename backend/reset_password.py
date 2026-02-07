import asyncio
import sys
import os
from app.database import init_db, async_session_maker
from app.models import User
from app.auth import get_password_hash
from sqlalchemy import select

async def reset_password():
    await init_db()
    
    async with async_session_maker() as session:
        email = "teacher@test.com"
        new_password = "password"
        
        # Check if user exists
        result = await session.execute(select(User).where(User.email == email))
        user = result.scalar_one_or_none()
        
        if user:
            print(f"Found user {email}. Resetting password...")
            user.password_hash = get_password_hash(new_password)
            await session.commit()
            print("Password successfully reset to 'password'")
        else:
            print(f"User {email} not found! Creating it...")
            new_user = User(
                email=email,
                password_hash=get_password_hash(new_password),
                role="instructor"
            )
            session.add(new_user)
            await session.commit()
            print(f"User Created with password '{new_password}'")

if __name__ == "__main__":
    sys.path.append(os.getcwd())
    asyncio.run(reset_password())
