import os
import json
import asyncio
from groq import Groq

GROQ_API_KEY = os.getenv('GROQ_API_KEY', '')

client = Groq(api_key=GROQ_API_KEY) if GROQ_API_KEY else None

async def generate_mcq_questions(topic: str, subject: str, difficulty: str, num_questions: int):
    if not GROQ_API_KEY or not client:
        return await _mock_generate_questions(topic, difficulty, num_questions)
    
    prompt = f\"\"\"Generate {num_questions} multiple choice questions about {topic} ({subject}).
Difficulty: {difficulty}

Requirements:
- Exactly 4 options per question (A, B, C, D)
- Only ONE correct answer per question
- Return ONLY valid JSON array, no markdown
\"\"\"
    try:
        chat_completion = client.chat.completions.create(
            messages=[
                {'role': 'system', 'content': 'You are an expert educational quiz generator. Return only valid JSON.'},
                {'role': 'user', 'content': prompt}
            ],
            model='llama3-70b-8192',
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
        validated = []
        for q in questions:
            if all(k in q for k in ['text', 'options', 'correct_index']):
                if len(q['options']) == 4 and 0 <= q['correct_index'] <= 3:
                    validated.append(q)
        return validated[:num_questions]
    except Exception as e:
        print(f'AI generation failed: {e}')
        return await _mock_generate_questions(topic, difficulty, num_questions)

async def _mock_generate_questions(topic: str, difficulty: str, num_questions: int):
    await asyncio.sleep(1)
    templates = {
        'machine learning': [
            {'text': 'What is supervised learning?', 'options': ['Learning without labels', 'Learning with labeled data', 'Learning by trial and error', 'Learning by clustering'], 'correct_index': 1},
            {'text': 'Which algorithm is used for classification?', 'options': ['Linear Regression', 'K-Means', 'Decision Trees', 'PCA'], 'correct_index': 2},
            {'text': \"What does 'overfitting' mean?\", 'options': ['Model performs well on training but poorly on new data', 'Model is too simple', 'Model has too few parameters', 'Model trains too slowly'], 'correct_index': 0},
        ],
        'python': [
            {'text': 'What is a Python list comprehension?', 'options': ['A way to create lists concisely', 'A type of loop', 'A debugging tool', 'A package manager'], 'correct_index': 0},
            {'text': 'Which keyword defines a function?', 'options': ['func', 'define', 'def', 'function'], 'correct_index': 2},
        ],
        'default': [
            {'text': f'What is the main concept of {topic}?', 'options': ['Option A', 'Option B', 'Option C', 'Option D'], 'correct_index': 1},
            {'text': f'Which applies to {difficulty} {topic}?', 'options': ['Wrong answer', 'Correct answer', 'Another wrong', 'Also wrong'], 'correct_index': 1},
        ]
    }
    topic_lower = topic.lower()
    base_questions = templates.get(topic_lower, templates['default'])
    result = []
    for i in range(num_questions):
        q = base_questions[i % len(base_questions)].copy()
        q['text'] = f'Q{i+1}: {q[\"text\"]}'
        result.append(q)
    return result
