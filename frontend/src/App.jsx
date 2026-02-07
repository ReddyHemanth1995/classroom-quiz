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
import InstructorLiveQuiz from './pages/InstructorLiveQuiz'
import StudentDashboard from './pages/StudentDashboard'
import InstructorProfile from './pages/InstructorProfile'
import StudentProfile from './pages/StudentProfile'
import PracticeHub from './pages/PracticeHub'
import StudentResults from './pages/StudentResults'
import InstructorReport from './pages/InstructorReport'
import { ToastProvider } from './components/Toast'

// Force Light Mode Component
const ThemeEnforcer = () => {
  React.useEffect(() => {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }, [])
  return null
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <Router>
          <div className='min-h-screen bg-gray-50'>
            <ThemeEnforcer />
            <Header />
            <main className='w-full'>
              <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/' element={<Login />} />
                <Route element={<ProtectedRoute allowedRoles={['instructor']} />}>
                  <Route path='/dashboard' element={<InstructorDashboard />} />
                  <Route path='/create-session' element={<CreateSession />} />
                  <Route path='/lobby/:sessionId' element={<SessionLobby />} />
                  <Route path='/session/:sessionId/live' element={<InstructorLiveQuiz />} />
                  <Route path='/reports' element={<InstructorReport />} />
                  <Route path='/settings' element={<InstructorProfile />} />
                </Route>
                <Route element={<ProtectedRoute allowedRoles={['student']} />}>
                  <Route path='/student-dashboard' element={<StudentDashboard />} />
                  <Route path='/practice-hub' element={<PracticeHub />} />
                  <Route path='/student-results' element={<StudentResults />} />
                  <Route path='/join' element={<JoinSession />} />
                  <Route path='/quiz/:sessionId' element={<TakeQuiz />} />
                  <Route path='/results/:attemptId' element={<Results />} />
                  <Route path='/student-profile' element={<StudentProfile />} />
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
