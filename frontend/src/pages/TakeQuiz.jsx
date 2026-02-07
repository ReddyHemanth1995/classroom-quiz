import React, { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'

export default function TakeQuiz() {
  const { sessionId } = useParams()
  const navigate = useNavigate()
  const { showToast } = useToast()

  const [session, setSession] = useState(null)
  const [quiz, setQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(null)
  const [answers, setAnswers] = useState({})
  const [quizStarted, setQuizStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(0)
  const [wsState, setWsState] = useState('connecting')

  const ws = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    fetchSession()
    connectWebSocket()

    return () => {
      if (ws.current) ws.current.close()
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [sessionId])

  const fetchSession = async () => {
    try {
      // In a real app we might fetch session info to show "Waiting for..."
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

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data)

      if (data.type === 'quiz_started' || (data.type === 'question_change' && data.question)) {
        setQuizStarted(true)
        setCurrentQuestion(data.question || data.current_question)
        // Reset timer if provided
        if (data.time_limit) startTimer(data.time_limit)
      } else if (data.type === 'quiz_ended') {
        navigate(`/results/${sessionId}`)
      }
    }
  }

  const startTimer = (seconds) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setTimeLeft(seconds)
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleAnswer = async (optionIndex) => {
    if (!currentQuestion) return

    // Optimistic update
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: optionIndex }))

    try {
      await fetch(`/api/sessions/${sessionId}/answer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          question_id: currentQuestion.id,
          option_index: optionIndex
        })
      })
    } catch (err) {
      console.error(err)
      showToast('Failed to submit answer', 'error')
    }
  }

  if (!quizStarted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white p-6">
        <div className="w-full max-w-md text-center flex flex-col items-center gap-6">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
            <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center relative z-10">
              <span className="material-symbols-outlined text-primary text-4xl">hourglass_empty</span>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-2">Waiting for Teacher</h2>
            <p className="text-[#617589] dark:text-gray-400">The quiz will begin shortly. Get ready!</p>
          </div>
          <div className="flex items-center gap-2 text-sm font-medium bg-white dark:bg-[#1a2632] px-4 py-2 rounded-full shadow-sm border border-[#dbe0e6] dark:border-gray-700">
            <div className={`size-2 rounded-full ${wsState === 'connected' ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`}></div>
            <span>{wsState === 'connected' ? 'Connected' : 'Connecting...'}</span>
          </div>
        </div>
      </div>
    )
  }

  if (!currentQuestion) return <div className="flex items-center justify-center h-screen dark:text-white">Loading question...</div>

  const optionColors = [
    { bg: 'hover:bg-red-50 dark:hover:bg-red-900/20', border: 'border-transparent hover:border-red-500', marker: 'bg-red-500' },
    { bg: 'hover:bg-blue-50 dark:hover:bg-blue-900/20', border: 'border-transparent hover:border-blue-500', marker: 'bg-blue-500' },
    { bg: 'hover:bg-amber-50 dark:hover:bg-amber-900/20', border: 'border-transparent hover:border-amber-500', marker: 'bg-amber-500' },
    { bg: 'hover:bg-emerald-50 dark:hover:bg-emerald-900/20', border: 'border-transparent hover:border-emerald-500', marker: 'bg-emerald-500' },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white overflow-hidden">

      {/* Header / Timer */}
      <header className="h-16 shrink-0 bg-white dark:bg-[#1a2632] border-b border-[#dbe0e6] dark:border-gray-700 px-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-3">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider">Live Quiz</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#617589]">timer</span>
          <span className={`font-mono font-bold text-xl ${timeLeft < 10 ? 'text-red-500 animate-pulse' : ''}`}>{timeLeft}s</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-10 relative">
        <div className="w-full flex flex-col gap-8 relative z-10 pb-20">

          {/* Question Text */}
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold leading-tight mb-8">
              {currentQuestion.text}
            </h1>
          </div>

          {/* Options */}
          <div className="flex flex-col gap-3">
            {currentQuestion.options && currentQuestion.options.map((opt, idx) => {
              const color = optionColors[idx % optionColors.length]
              const isSelected = answers[currentQuestion.id] === idx

              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(idx)}
                  className={`group relative overflow-hidden rounded-xl bg-white dark:bg-[#1a2632] border-2 shadow-sm transition-all h-16 md:h-20 flex items-center px-6 text-left 
                      ${isSelected
                      ? 'border-primary ring-1 ring-primary transform scale-[1.02]'
                      : `${color.border} ${color.bg}`
                    }
                    `}
                >
                  <div className={`flex items-center justify-center size-8 md:size-10 rounded-lg text-white font-black text-lg shrink-0 mr-4 shadow-sm transition-transform group-hover:scale-110 ${color.marker}`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-base md:text-lg font-bold text-[#111418] dark:text-white flex-1">{opt}</span>

                  {isSelected && (
                    <span className="material-symbols-outlined text-primary text-2xl animate-in fade-in zoom-in spin-in-12">check_circle</span>
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </main>

      {/* Footer Status */}
      <div className="fixed bottom-0 left-0 w-full bg-white dark:bg-[#1a2632] border-t border-[#dbe0e6] dark:border-gray-700 p-4 text-center text-sm text-[#617589] dark:text-gray-400 z-20">
        {Object.keys(answers).length > 0 ? "Answer submitted" : "Select an answer"}
      </div>
    </div>
  )
}
