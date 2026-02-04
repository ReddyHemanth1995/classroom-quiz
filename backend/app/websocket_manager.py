from typing import Dict, List
from fastapi import WebSocket

class ConnectionManager:
    def __init__(self):
        self.active_connections: Dict[str, List[WebSocket]] = {}
        self.participants: Dict[str, List[dict]] = {}

    async def connect(self, websocket: WebSocket, session_id: str, participant: dict):
        await websocket.accept()
        if session_id not in self.active_connections:
            self.active_connections[session_id] = []
            self.participants[session_id] = []
        self.active_connections[session_id].append(websocket)
        self.participants[session_id].append(participant)
        await self.broadcast_participant_count(session_id)

    def disconnect(self, websocket: WebSocket, session_id: str, participant_id: str):
        if session_id in self.active_connections:
            if websocket in self.active_connections[session_id]:
                self.active_connections[session_id].remove(websocket)
            self.participants[session_id] = [p for p in self.participants[session_id] if p.get('id') != participant_id]

    async def broadcast(self, session_id: str, message: dict):
        if session_id in self.active_connections:
            disconnected = []
            for connection in list(self.active_connections[session_id]):
                try:
                    await connection.send_json(message)
                except:
                    disconnected.append(connection)
            for conn in disconnected:
                if conn in self.active_connections[session_id]:
                    self.active_connections[session_id].remove(conn)

    async def broadcast_participant_count(self, session_id: str):
        count = len(self.participants.get(session_id, []))
        await self.broadcast(session_id, {'type': 'participant_count', 'count': count})

    async def start_quiz(self, session_id: str):
        await self.broadcast(session_id, {'type': 'quiz_started', 'message': 'Quiz is starting now!'})

    async def end_quiz(self, session_id: str):
        await self.broadcast(session_id, {'type': 'quiz_ended', 'message': 'Quiz has ended'})

    def get_participant_count(self, session_id: str) -> int:
        return len(self.participants.get(session_id, []))

manager = ConnectionManager()
