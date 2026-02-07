import os
import json
import asyncio
from groq import Groq

GROQ_API_KEY = os.getenv('GROQ_API_KEY', '')
print(f"DEBUG: Loading ai_service. Key found: {bool(GROQ_API_KEY)}")
if GROQ_API_KEY:
    print(f"DEBUG: Key prefix: {GROQ_API_KEY[:4]}...")

client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

async def generate_mcq_questions(topic: str, subject: str, difficulty: str, num_questions: int):
    if not GROQ_API_KEY or not client:
        print("DEBUG: Using MOCK generation")
        return await _mock_generate_questions(topic, difficulty, num_questions)
    
    prompt = f"""Generate {num_questions} multiple choice questions about {topic} ({subject}).
Difficulty: {difficulty}

Requirements:
- Exactly 4 options per question (A, B, C, D)
- Only ONE correct answer per question
- Return ONLY valid JSON array, no markdown
- JSON format MUST be:
[
  {{
    "text": "Question text here",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correct_index": 0
  }}
]
"""
    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {'role': 'system', 'content': 'You are an expert educational quiz generator. Return only valid JSON.'},
                {'role': 'user', 'content': prompt}
            ],
            model='llama-3.3-70b-versatile',
            temperature=0.7,
            max_tokens=4000,
        )
        response_text = chat_completion.choices[0].message.content
        
        json_str = response_text
        if '`json' in response_text:
            json_str = response_text.split('`json')[1].split('`')[0]
        elif '`' in response_text:
            json_str = response_text.split('`')[1].split('`')[0]
        
        questions = json.loads(json_str.strip())
        print(f"DEBUG: AI Generated Content: {questions}")
        
        # Handle wrapper object case
        if isinstance(questions, dict):
            # Try to find the list in common keys
            for key in ['questions', 'data', 'quiz']:
                if key in questions and isinstance(questions[key], list):
                    questions = questions[key]
                    break
            else:
                # If valid list not found in dict, fail (or maybe it IS a single question object?)
                pass

        if not isinstance(questions, list):
             print("DEBUG: Parsed JSON is not a list")
             return await _mock_generate_questions(topic, difficulty, num_questions)

        validated = []
        for q in questions:
            if all(k in q for k in ['text', 'options', 'correct_index']):
                if len(q['options']) == 4 and 0 <= q['correct_index'] <= 3:
                    validated.append(q)
        return validated[:num_questions]
    except Exception as e:
        print(f'AI generation failed: {e}')
        return await _mock_generate_questions(topic, difficulty, num_questions)

async def generate_fun_fact(topic: str = "science"):
    if not GROQ_API_KEY or not client:
         return {
            "title": "Mock Fact: Honey Bees",
            "text": "Honey bees communicate via a waggle dance.",
            "image": "https://images.unsplash.com/photo-1587049352851-8d4e1613d28f?w=600&auto=format&fit=crop"
        }

    prompt = f"""Generate a "Fun Fact" about {topic} or general knowledge.
Return ONLY valid JSON with no markdown.
JSON format:
{{
  "title": "Short Title",
  "text": "One interesting sentence about the fact.",
  "image_keyword": "keyword to search image" 
}}
"""
    try:
        chat_completion = client.chat.completions.create(
             messages=[
                {'role': 'system', 'content': 'You are a trivia expert. Return only valid JSON.'},
                {'role': 'user', 'content': prompt}
            ],
            model='llama-3.3-70b-versatile',
            temperature=0.9,
            max_tokens=200,
        )
        response_text = chat_completion.choices[0].message.content
        json_str = response_text
        if '`json' in response_text:
            json_str = response_text.split('`json')[1].split('`')[0]
        elif '`' in response_text:
            json_str = response_text.split('`')[1].split('`')[0]
            
        data = json.loads(json_str.strip())
        
        # Map keyword to a static image URL or Unsplash search (simulated)
        # For now, we will select a random high-quality image based on category if possible, or use a default
        images = [
            "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop", # Space/Science
            "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop", # Math
            "https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=600&auto=format&fit=crop", # History/Old
            "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&auto=format&fit=crop", # Nature
        ]
        import random
        data['image'] = random.choice(images)
        
        return data
    except Exception as e:
        print(f"AI Fact Gen Error: {e}")
        return {
            "title": "Error Fact",
            "text": "Could not generate fact at this time.",
            "image": "https://images.unsplash.com/photo-1533035353717-3f6a989cc98a?w=600&auto=format&fit=crop"
        }

async def _mock_generate_questions(topic: str, difficulty: str, num_questions: int):
    await asyncio.sleep(1)
    templates = {
        'machine learning': [
            {'text': 'What is supervised learning?', 'options': ['Learning without labels', 'Learning with labeled data', 'Learning by trial and error', 'Learning by clustering'], 'correct_index': 1},
            {'text': 'Which algorithm is used for classification?', 'options': ['Linear Regression', 'K-Means', 'Decision Trees', 'PCA'], 'correct_index': 2},
            {'text': "What does 'overfitting' mean?", 'options': ['Model performs well on training but poorly on new data', 'Model is too simple', 'Model has too few parameters', 'Model trains too slowly'], 'correct_index': 0},
        ],
        'python': [
            {'text': 'What is a Python list comprehension?', 'options': ['A way to create lists concisely', 'A type of loop', 'A debugging tool', 'A package manager'], 'correct_index': 0},
            {'text': 'Which keyword defines a function?', 'options': ['func', 'define', 'def', 'function'], 'correct_index': 2},
            {'text': 'What is a dictionary?', 'options': ['Ordered list', 'Key-value pairs', 'Constant value', 'Function type'], 'correct_index': 1},
        ],
        'default': [
            {'text': f'What is the main concept of {topic}?', 'options': ['Option A', 'Option B', 'Option C', 'Option D'], 'correct_index': 1},
            {'text': f'Which applies to {difficulty} {topic}?', 'options': ['Wrong answer', 'Correct answer', 'Another wrong', 'Also wrong'], 'correct_index': 1},
             {'text': f'Key feature of {topic}?', 'options': ['Feature 1', 'Feature 2', 'Feature 3', 'Feature 4'], 'correct_index': 0},
        ]
    }
    topic_lower = topic.lower()
    base_questions = templates.get(topic_lower, templates['default'])
    result = []
    for i in range(num_questions):
        q = base_questions[i % len(base_questions)].copy()
        q['text'] = f'Q{i+1}: {q["text"]}'
        result.append(q)
    return result
