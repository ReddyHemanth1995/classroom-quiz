import requests
import sys

BASE_URL = "http://localhost:8000"

def test_flow():
    print("1. Testing Instructor Login...")
    session = requests.Session()
    # Login expects form data
    res = session.post(f"{BASE_URL}/api/auth/login", data={'email': 'teacher@test.com', 'password': 'password'})
            
    if res.status_code != 200:
        print(f"Login failed: {res.status_code} {res.text}")
        return
    
    token = res.json()['access_token']
    headers = {'Authorization': f'Bearer {token}'}
    print("   Instructor Login Successful.")

    print("\n2. Generating Quiz (Mock/AI)...")
    # API expects form data, NOT JSON
    quiz_data = {
        "title": "Integration Test Quiz",
        "topic": "General Knowledge",
        "subject": "General",
        "difficulty": "medium",
        "num_questions": 5,
        "time_limit_minutes": 10
    }
    
    res = session.post(f"{BASE_URL}/api/quizzes/generate", data=quiz_data, headers=headers)
    
    if res.status_code == 200:
        quiz_id = res.json()['quiz_id']
        print(f"   Quiz Created: {quiz_id}")
        
        print("\n3. Creating Live Session...")
        # API expects form data
        session_data = {
            "quiz_id": quiz_id,
            "time_limit_minutes": 15
        }
        res = session.post(f"{BASE_URL}/api/sessions", data=session_data, headers=headers)
        
        if res.status_code == 200:
            sess_json = res.json()
            pin = sess_json['pin']
            session_id = sess_json['session_id']
            print(f"   Session Created! ID: {session_id} PIN: {pin}")
            
            print("\n4. Testing Student PIN Verification...")
            # Verify session exists (Student Join flow)
            res = requests.get(f"{BASE_URL}/api/sessions/{pin}")
            if res.status_code == 200:
                print(f"   Student PIN Verified. Session State: {res.json()['state']}")
            else:
                print(f"   Student PIN Check Failed: {res.status_code} {res.text}")

        else:
             print(f"   Session Creation Failed: {res.status_code} {res.text}")
             
    else:
        # If 422, print details
        print(f"   Quiz Generation Failed: {res.status_code} {res.text}")

if __name__ == "__main__":
    test_flow()
