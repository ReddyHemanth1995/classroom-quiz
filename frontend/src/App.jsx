import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Header from './components/Header'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import InstructorDashboard from './pages/InstructorDashboard'
import CreateSession from './pages/CreateSession'
import SessionLobby from './pages/SessionLobby'
import JoinSession from './pages/JoinSession'
import TakeQuiz from './pages/TakeQuiz'
import Results from './pages/Results'
import { ToastProvider } from './components/Toast'

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <div className='min-h-screen bg-apple-gray-6'>
            <Header />
            <main className='container mx-auto px-4 py-8 max-w-5xl'>
              <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/' element={<Login />} />
                <Route element={<ProtectedRoute allowedRoles={['instructor']} />}>
                  <Route path='/dashboard' element={<InstructorDashboard />} />
                  <Route path='/create-session' element={<CreateSession />} />
                  <Route path='/lobby/:sessionId' element={<SessionLobby />} />
                </Route>
                <Route element={<ProtectedRoute allowedRoles={['student']} />}>
                  <Route path='/join' element={<JoinSession />} />
                  <Route path='/quiz/:sessionId' element={<TakeQuiz />} />
                  <Route path='/results/:attemptId' element={<Results />} />
                </Route>
                <Route path='*' element={<Login />} />
              </Routes>
            </main>
          </div>
        </Router>
      </ToastProvider>
    </AuthProvider>
  )
}

export default App
