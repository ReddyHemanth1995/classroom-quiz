import requests
import json

def test_login():
    url = "http://localhost:8000/api/auth/login"
    payload = {
        "email": "teacher@test.com",
        "password": "password"
    }
    
    # Backend main.py: login(email: str = Form(...), password: str = Form(...))
    print("Attempt 1: Sending as Form Data")
    try:
        response = requests.post(url, data=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        if response.status_code == 200:
            print("SUCCESS (Form Data)")
            return
    except Exception as e:
        print(f"Error: {e}")

    print("\nAttempt 2: Sending as JSON")
    try:
        response = requests.post(url, json=payload)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        if response.status_code == 200:
            print("SUCCESS (JSON)")
            return
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_login()
