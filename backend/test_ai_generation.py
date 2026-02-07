import asyncio
import os
import sys

# Add backend to path
sys.path.append(os.getcwd())

from dotenv import load_dotenv
load_dotenv()

from app.ai_service import generate_mcq_questions

async def test_ai():
    print("Testing AI Generation...")
    try:
        topic = "Photosynthesis"
        subject = "Biology"
        difficulty = "medium"
        num = 2
        
        result = await generate_mcq_questions(topic, subject, difficulty, num)
        
        if result:
            print(f"SUCCESS! Needed {num}, got {len(result)}")
            print(f"Sample Question: {result[0]['text']}")
        else:
            print("FAILURE: Returns empty list or None")
            
    except Exception as e:
        print(f"CRITICAL ERROR: {e}")

if __name__ == "__main__":
    asyncio.run(test_ai())
