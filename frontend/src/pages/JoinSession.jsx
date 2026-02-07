
import React, { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Keyboard, ArrowRight, User } from 'lucide-react'

export default function JoinSession() {
  const [searchParams] = useSearchParams()
  const initialPin = searchParams.get('pin') || ''

  const [pin, setPin] = useState(initialPin)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [sessionInfo, setSessionInfo] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (pin.length === 6) {
      validatePin(pin)
    }
  }, [])

  const validatePin = async (pinToCheck) => {
    setLoading(true)
    setError('')

    try {
      const res = await fetch(`/api/sessions/${pinToCheck}`)
      if (res.ok) {
        const data = await res.json()
        setSessionInfo(data)
      } else {
        setError('Invalid PIN. Please check and try again.')
        setSessionInfo(null)
      }
    } catch (err) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handlePinChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6)
    setPin(value)
    setError('')
    setSessionInfo(null)

    if (value.length === 6) {
      validatePin(value)
    }
  }

  const handleJoin = async () => {
    if (!sessionInfo) return

    // Store participant name temporarily (optional feature)
    localStorage.setItem('participantName', name || 'Anonymous')

    // Navigate to quiz waiting room
    navigate(`/quiz/${sessionInfo.session_id}`, {
      state: {
        session: sessionInfo,
        pin: pin
      }
    })
  }

  return (
    <div className='min-h-[80vh] flex items-center justify-center'>
      <div className='card w-full max-w-md'>
        <div className='text-center mb-8'>
          <div className='w-16 h-16 bg-apple-blue rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-apple'>
            <Keyboard className='w-8 h-8 text-white' />
          </div>
          <h1 className='title-large'>Join Session</h1>
          <p className='text-body mt-2'>Enter the 6-digit PIN from your teacher</p>
        </div>

        <div className='space-y-6'>
          {/* PIN Input */}
          <div>
            <div className='flex justify-center gap-2 mb-4'>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-2xl font-bold transition-all ${pin[i] ? 'border-apple-blue bg-apple-blue/5 text-apple-blue' : 'border-apple-gray-5 text-apple-gray'
                    }`}
                >
                  {pin[i] || '•'}
                </div>
              ))}
            </div>
            <input
              type='text'
              inputMode='numeric'
              pattern='[0-9]*'
              maxLength={6}
              value={pin}
              onChange={handlePinChange}
              className='absolute opacity-0 w-full h-20 cursor-text'
              style={{ top: '40%' }}
              placeholder='Enter PIN'
              autoFocus
            />
          </div>

          {/* Session Info */}
          {loading && (
            <div className='text-center py-4'>
              <div className='w-8 h-8 border-4 border-apple-blue border-t-transparent rounded-full animate-spin mx-auto' />
            </div>
          )}

          {error && (
            <div className='bg-apple-red/10 text-apple-red px-4 py-3 rounded-xl text-sm text-center'>
              {error}
            </div>
          )}

          {sessionInfo && (
            <div className='bg-apple-blue/5 border border-apple-blue/20 rounded-xl p-4'>
              <h3 className='font-semibold text-apple-black mb-1'>{sessionInfo.quiz_title}</h3>
              <p className='text-small'>{sessionInfo.question_count} questions • {sessionInfo.participant_count} joined</p>

              <div className='mt-4 pt-4 border-t border-apple-blue/10'>
                <label className='block text-sm font-medium text-apple-black mb-2'>
                  <User className='w-4 h-4 inline mr-1' />
                  Your Name (optional)
                </label>
                <input
                  type='text'
                  placeholder='Enter your name'
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className='input-field'
                />
              </div>

              <button
                onClick={handleJoin}
                className='btn-primary w-full mt-4 flex items-center justify-center gap-2'
              >
                Join Session
                <ArrowRight className='w-5 h-5' />
              </button>
            </div>
          )}
        </div>

        {/* Hidden input for accessibility/mobile */}
        <input
          type='number'
          value={pin}
          onChange={handlePinChange}
          className='sr-only'
          aria-label='PIN'
        />
      </div>
    </div>
  )
}


