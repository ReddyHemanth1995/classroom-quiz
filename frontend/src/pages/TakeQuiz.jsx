
import React, { useEffect, useState, useRef } from 'react'
import { useParams, useLocation, useNavigate } from 'react-router-dom'
import { Clock, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react'

export default function TakeQuiz() {
  const { sessionId } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const ws = useRef(null)
  
  const [session, setSession] = useState(location.state?.session || null)
  const [quiz, setQuiz] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeLeft, setTimeLeft] = useState(0)
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizEnded, setQuizEnded] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [wsState, setWsState] = useState('connecting')

  useEffect(() => {
    if (!session) {
      fetchSession()
    } else {
      setQuiz(session.quiz || null)
      setTimeLeft(session.time_limit_seconds || 900)
    }
    
    connectWebSocket()
    
    return () => {
      if (ws.current) ws.current.close()
    }
  }, [sessionId])

  useEffect(() => {
    if (!quizStarted || timeLeft <= 0) return
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)
    
    return () => clearInterval(timer)
  }, [quizStarted, timeLeft])

  const fetchSession = async () => {
    try {
      // Would need endpoint to get session with quiz details
      // For now, redirect to join if no state
      navigate('/join')
    } catch (err) {
      console.error(err)
    }
  }

  const connectWebSocket = () => {
    const token = localStorage.getItem('token')
    ws.current = new WebSocket(ws://localhost:8000/ws/session/?token=)

    ws.current.onopen = () => setWsState('connected')
    ws.current.onclose = () => setWsState('disconnected')
    
    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      
      if (data.type === 'quiz_started') {
        setQuizStarted(true)
      } else if (data.type === 'quiz_ended') {
        setQuizEnded(true)
        if (!submitting) handleSubmit()
      }
    }
  }

  const handleAnswer = (questionId, optionIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }))
  }

  const handleSubmit = async () => {
    if (submitting) return
    setSubmitting(true)
    
    try {
      const res = await fetch(/api/quizzes//attempt, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': Bearer 
        },
        body: JSON.stringify({ answers })
      })
      
      if (res.ok) {
        const data = await res.json()
        navigate(/results/)
      }
    } catch (err) {
      console.error(err)
      alert('Failed to submit. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return ${mins}:
  }

  if (!quizStarted) {
    return (
      <div className='min-h-[80vh] flex items-center justify-center'>
        <div className='card text-center max-w-md w-full'>
          <div className='w-20 h-20 bg-apple-blue/10 rounded-full flex items-center justify-center mx-auto mb-6'>
            <div className='w-3 h-3 bg-apple-blue rounded-full animate-pulse' />
          </div>
          <h2 className='title-large mb-2'>Waiting for Teacher</h2>
          <p className='text-body mb-6'>The quiz will start automatically when your teacher begins the session.</p>
          <div className='flex items-center justify-center gap-2 text-small'>
            <div className={w-2 h-2 rounded-full } />
            {wsState === 'connected' ? 'Connected' : 'Reconnecting...'}
          </div>
        </div>
      </div>
    )
  }

  const questions = quiz?.questions || []
  const currentQ = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className='max-w-3xl mx-auto'>
      {/* Header */}
      <div className='card mb-6 flex items-center justify-between sticky top-20 z-10'>
        <div className='flex items-center gap-4'>
          <span className='text-sm font-medium text-apple-gray'>
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <div className='w-32 h-2 bg-apple-gray-6 rounded-full overflow-hidden'>
            <div 
              className='h-full bg-apple-blue transition-all duration-300' 
              style={{ width: ${progress}% }}
            />
          </div>
        </div>
        
        <div className={lex items-center gap-2 px-4 py-2 rounded-lg }>
          <Clock className='w-5 h-5' />


          <span className='font-mono font-bold text-lg'>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Question */}
      {currentQ && (
        <div className='card mb-6'>
          <h2 className='text-xl font-medium text-apple-black mb-6 leading-relaxed'>
            {currentQ.text}
          </h2>
          
          <div className='space-y-3'>
            {currentQ.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(currentQ.id, idx)}
                className={w-full p-4 rounded-xl border-2 text-left transition-all }
              >
                <span className='inline-flex items-center justify-center w-8 h-8 rounded-lg bg-apple-gray-6 text-sm font-medium mr-3'>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className='text-apple-black'>{option}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className='flex items-center justify-between'>
        <button
          onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
          disabled={currentQuestion === 0}
          className='btn-secondary flex items-center gap-2 disabled:opacity-50'
        >
          <ChevronLeft className='w-5 h-5' />
          Previous
        </button>

        <div className='flex gap-2'>
          {questions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentQuestion(idx)}
              className={w-2 h-2 rounded-full transition-all }
            />
          ))}
        </div>

        {currentQuestion < questions.length - 1 ? (
          <button
            onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
            className='btn-secondary flex items-center gap-2'
          >
            Next
            <ChevronRight className='w-5 h-5' />
          </button>
        ) : (
          <button
            onClick={() => {
              const unanswered = questions.filter(q => answers[q.id] === undefined).length
              if (unanswered > 0) {
                if (!confirm(You have  unanswered questions. Submit anyway?)) return
              }
              handleSubmit()
            }}
            disabled={submitting}
            className='btn-primary flex items-center gap-2'
          >
            {submitting ? 'Submitting...' : 'Submit Quiz'}
          </button>
        )}
      </div>

      {/* Unanswered Warning */}
      {questions.filter(q => answers[q.id] === undefined).length > 0 && (
        <div className='mt-6 flex items-center gap-2 text-apple-red text-sm'>
          <AlertCircle className='w-4 h-4' />
          {questions.filter(q => answers[q.id] === undefined).length} questions unanswered
        </div>
      )}
    </div>
  )
}


