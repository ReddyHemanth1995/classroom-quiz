import React, { useEffect, useState, useRef } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { Users, Play, Square, Copy, Check, Maximize2, Minimize2 } from 'lucide-react'

export default function SessionLobby() {
  const { sessionId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const ws = useRef(null)
  
  const [session, setSession] = useState(location.state?.session || null)
  const [quiz, setQuiz] = useState(location.state?.quiz || null)
  const [participantCount, setParticipantCount] = useState(0)
  const [wsState, setWsState] = useState('connecting')
  const [copied, setCopied] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [starting, setStarting] = useState(false)

  useEffect(() => {
    if (!session) {
      // Fetch session if navigated directly
      fetchSession()
    }
    
    connectWebSocket()
    
    // Keyboard shortcuts
    const handleKeyPress = (e) => {
      if (e.key === 's' || e.key === 'S') handleStart()
      if (e.key === 'e' || e.key === 'E') handleEnd()
    }
    window.addEventListener('keydown', handleKeyPress)
    
    return () => {
      window.removeEventListener('keydown', handleKeyPress)
      if (ws.current) ws.current.close()
    }
  }, [sessionId])

  const fetchSession = async () => {
    try {
      const res = await fetch(`/api/sessions/${sessionId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      const data = await res.json()
      setSession(data)
    } catch (err) {
      console.error(err)
    }
  }

  const connectWebSocket = () => {
    const token = localStorage.getItem('token')
    ws.current = new WebSocket(`ws://localhost:8000/ws/session/${sessionId}?token=${token}`)

    ws.current.onopen = () => setWsState('connected')
    ws.current.onclose = () => setWsState('disconnected')
    ws.current.onerror = () => setWsState('disconnected')

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      
      if (data.type === 'participant_count') {
        setParticipantCount(data.count)
      } else if (data.type === 'quiz_started') {
        // Students will auto-redirect, instructor stays or goes to monitoring view
        alert('Quiz started! Students are now taking the quiz.')
      }
    }
  }

  const handleStart = async () => {
    if (!session || starting) return
    setStarting(true)
    
    try {
      const res = await fetch(`/api/sessions/${sessionId}/start`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      
      if (res.ok) {
        // WebSocket will broadcast to students
      }
    } catch (err) {
      console.error(err)
    } finally {
      setStarting(false)
    }
  }

  const handleEnd = async () => {
    if (!session) return
    
    try {
      await fetch(`/api/sessions/${sessionId}/end`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      navigate('/dashboard')
    } catch (err) {
      console.error(err)
    }
  }

  const copyPin = () => {
    if (session?.pin) {
      navigator.clipboard.writeText(session.pin)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }
}




  if (!session) return <div className='text-center py-20'>Loading...</div>

  const joinUrl = ${window.location.origin}/join?pin=

  return (
    <div className={min-h-screen flex flex-col }>
      {/* Header Bar */}
      <div className='bg-white border-b border-apple-gray-5 px-6 py-4 flex items-center justify-between'>
        <div>
          <h1 className='font-semibold text-lg'>{quiz?.title || 'Live Session'}</h1>
          <p className='text-small'>Projector View</p>
        </div>
        <div className='flex items-center gap-3'>
          <div className={lex items-center gap-2 px-3 py-1 rounded-full text-sm }>
            <div className={w-2 h-2 rounded-full } />
            {wsState === 'connected' ? 'Live' : 'Offline'}
          </div>
          <button onClick={toggleFullscreen} className='p-2 hover:bg-apple-gray-6 rounded-lg'>
            {isFullscreen ? <Minimize2 className='w-5 h-5' /> : <Maximize2 className='w-5 h-5' />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className='flex-1 flex items-center justify-center p-8'>
        <div className='w-full max-w-6xl grid grid-cols-2 gap-12 items-center'>
          
          {/* Left: QR Code */}
          <div className='flex flex-col items-center'>
            <div className='bg-white p-8 rounded-3xl shadow-apple mb-6'>
              {session.qr_code ? (
                <img 
                  src={session.qr_code} 
                  alt='Join QR Code' 
                  className='w-64 h-64'
                />
              ) : (
                <div className='w-64 h-64 bg-apple-gray-6 rounded-2xl flex items-center justify-center'>
                  <div className='w-8 h-8 border-4 border-apple-blue border-t-transparent rounded-full animate-spin' />
                </div>
              )}
            </div>
            <p className='text-body text-center'>Scan to join instantly</p>
          </div>

          {/* Right: PIN & Info */}
          <div className='space-y-8'>
            <div className='text-center'>
              <p className='text-body mb-2'>Enter PIN at {window.location.origin}/join</p>
              <button 
                onClick={copyPin}
                className='group relative bg-white rounded-2xl shadow-apple p-8 w-full hover:shadow-apple transition-shadow'
              >
                <span className='text-7xl font-bold tracking-widest text-apple-black tabular-nums'>
                  {session.pin}
                </span>
                <div className='absolute top-4 right-4 text-apple-gray group-hover:text-apple-blue transition-colors'>
                  {copied ? <Check className='w-6 h-6 text-apple-green' /> : <Copy className='w-6 h-6' />}
                </div>
                {copied && (
                  <span className='absolute -top-2 left-1/2 -translate-x-1/2 bg-apple-black text-white text-xs px-3 py-1 rounded-full'>
                    Copied!
                  </span>
                )}
              </button>
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div className='bg-white rounded-2xl p-6 text-center shadow-apple-sm'>
                <Users className='w-8 h-8 text-apple-blue mx-auto mb-2' />
                <div className='text-4xl font-bold text-apple-black'>{participantCount}</div>
                <div className='text-small'>Joined</div>
              </div>
              <div className='bg-white rounded-2xl p-6 text-center shadow-apple-sm'>
                <div className='text-4xl font-bold text-apple-black'>{quiz?.questions?.length || 0}</div>
                <div className='text-small'>Questions</div>
              </div>
            </div>

            <div className='flex gap-4'>
              <button
                onClick={handleStart}
                disabled={starting || participantCount === 0}
                className='flex-1 btn-primary py-4 text-lg flex items-center justify-center gap-2 disabled:opacity-50'
              >
                {starting ? (
                  <div className='w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin' />
                ) : (
                  <Play className='w-6 h-6 fill-current' />
                )}
                Start Quiz (S)
              </button>
              <button
                onClick={handleEnd}
                className='btn-secondary py-4 px-6 flex items-center gap-2 text-apple-red hover:bg-apple-red/10'
              >
                <Square className='w-5 h-5 fill-current' />
                End (E)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Instructions */}
      <div className='bg-white border-t border-apple-gray-5 px-6 py-3 flex justify-center gap-8 text-sm text-apple-gray'>
        <span>Press <kbd className='px-2 py-1 bg-apple-gray-6 rounded text-apple-black font-mono'>S</kbd> to Start</span>
        <span>Press <kbd className='px-2 py-1 bg-apple-gray-6 rounded text-apple-black font-mono'>E</kbd> to End</span>
      </div>
    </div>
  )
}


