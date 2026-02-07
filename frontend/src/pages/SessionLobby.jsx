import React, { useEffect, useState, useRef } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import DashboardSidebar from '../components/DashboardSidebar'

export default function SessionLobby() {
  const { sessionId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const [session, setSession] = useState(location.state?.session || null)
  const [quiz, setQuiz] = useState(location.state?.quiz || null)
  const [participantCount, setParticipantCount] = useState(0)
  const [wsState, setWsState] = useState('connecting')
  const [starting, setStarting] = useState(false)
  const ws = useRef(null)

  useEffect(() => {
    if (!session) {
      fetchSession()
    }
    connectWebSocket()

    return () => {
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
        // Redirect to live view
        navigate(`/session/${sessionId}/live`)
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
        // WebSocket will broadcast quiz_started
      }
    } catch (err) {
      console.error(err)
      setStarting(false)
    }
  }

  if (!session) return <div className="flex items-center justify-center h-screen">Loading...</div>

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200">
      <DashboardSidebar />

      <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
        {/* Header */}
        <header className="h-16 shrink-0 bg-white dark:bg-[#1a2632] border-b border-[#dbe0e6] dark:border-gray-700 px-6 lg:px-10 flex items-center justify-between z-20">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded-full transition-colors">
              <span className="material-symbols-outlined text-[#617589] dark:text-gray-400">arrow_back</span>
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${wsState === 'connected' ? 'bg-green-400' : 'bg-red-400'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${wsState === 'connected' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                </span>
                <h2 className="text-lg font-bold text-[#111418] dark:text-white leading-none">{quiz?.title || 'Live Quiz'}</h2>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-gray-50 dark:bg-gray-700/50 rounded-lg text-xs font-medium text-[#617589] dark:text-gray-400">
              <span className="material-symbols-outlined text-base">music_note</span>
              <span>Lobby Music</span>
            </div>
            <button onClick={() => document.documentElement.requestFullscreen()} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[#617589] dark:text-gray-400 transition-colors" title="Toggle Fullscreen">
              <span className="material-symbols-outlined">fullscreen</span>
            </button>
          </div>
        </header>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Left Panel: QR & PIN */}
          <div className="md:w-5/12 lg:w-4/12 bg-primary relative flex flex-col items-center justify-center p-8 text-center overflow-hidden shrink-0">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '32px 32px' }}></div>
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-blue-300 opacity-10 rounded-full blur-3xl"></div>

            <div className="relative z-10 flex flex-col items-center w-full max-w-sm mx-auto">
              <div className="bg-white p-4 rounded-3xl shadow-2xl mb-8 transform transition hover:scale-105 duration-300">
                {session.qr_code ? (
                  <img alt="QR Code to join quiz" className="w-48 h-48 lg:w-56 lg:h-56 object-contain" src={session.qr_code} />
                ) : (
                  <div className="w-48 h-48 lg:w-56 lg:h-56 bg-gray-200 flex items-center justify-center rounded-xl">Loading QR...</div>
                )}
              </div>
              <div className="space-y-6 w-full">
                <div className="flex flex-col gap-1">
                  <p className="text-blue-100 text-sm font-bold uppercase tracking-[0.2em]">Join at</p>
                  <p className="text-white text-2xl font-bold">qzmaker.com</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-lg relative group cursor-pointer" onClick={() => navigator.clipboard.writeText(session.pin)}>
                  <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Game PIN</p>
                  <p className="text-5xl lg:text-6xl font-black font-mono text-white tracking-widest drop-shadow-md">{session.pin}</p>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl text-white font-bold">Click to Copy</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Lobby */}
          <div className="md:w-7/12 lg:w-8/12 bg-[#f6f7f8] dark:bg-[#101922] flex flex-col relative w-full">
            <div className="p-6 md:p-8 pb-4 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-2xl font-bold text-[#111418] dark:text-white">Lobby</h3>
                <p className="text-sm text-[#617589] dark:text-gray-400 mt-1">Waiting for students to join...</p>
              </div>
              <div className="flex items-center gap-3 px-5 py-2.5 bg-white dark:bg-[#1a2632] rounded-xl shadow-sm border border-[#dbe0e6] dark:border-gray-700">
                <span className="material-symbols-outlined text-primary">person</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-xl font-bold text-[#111418] dark:text-white">{participantCount}</span>
                  <span className="text-xs font-bold text-[#617589] dark:text-gray-500 uppercase tracking-wide">Joined</span>
                </div>
              </div>
            </div>

            {/* Participants Grid */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 pt-0">
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {/* Placeholder for participants since backend only sends count currently */}
                {Array.from({ length: participantCount }).map((_, i) => (
                  <div key={i} className="bg-white dark:bg-[#1a2632] p-3 rounded-xl border border-[#dbe0e6] dark:border-gray-700 shadow-sm flex items-center gap-3 animate-[fade-in_0.3s_ease-out_forwards]">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 flex items-center justify-center font-bold text-sm shrink-0">
                      S{i + 1}
                    </div>
                    <span className="font-medium text-[#111418] dark:text-white truncate">Student {i + 1}</span>
                  </div>
                ))}
                {participantCount === 0 && (
                  <div className="col-span-full flex flex-col items-center justify-center h-64 text-gray-400">
                    <span className="material-symbols-outlined text-6xl mb-4 opacity-50">diversity_3</span>
                    <p>Waiting for players...</p>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="absolute bottom-24 left-0 right-0 h-12 bg-gradient-to-t from-[#f6f7f8] dark:from-[#101922] to-transparent pointer-events-none"></div>
            <div className="h-24 bg-white dark:bg-[#1a2632] border-t border-[#dbe0e6] dark:border-gray-700 p-6 flex items-center justify-between shrink-0 z-20">
              <button onClick={() => alert('Settings not implemented')} className="flex items-center justify-center gap-2 rounded-xl h-12 px-6 border border-[#dbe0e6] dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-[#111418] dark:text-white font-bold transition-colors">
                <span className="material-symbols-outlined">settings</span>
                <span>Quiz Settings</span>
              </button>
              <button
                onClick={handleStart}
                disabled={participantCount === 0 || starting}
                className="flex items-center justify-center gap-2 rounded-xl h-12 px-8 bg-primary hover:bg-blue-600 text-white font-bold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {starting ? 'Starting...' : 'Start Quiz Now'}
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
