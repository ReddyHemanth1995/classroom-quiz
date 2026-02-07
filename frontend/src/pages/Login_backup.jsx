import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Mail, Lock, UserCircle, GraduationCap, Loader2 } from 'lucide-react'
import { useToast } from '../components/Toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [isRegistering, setIsRegistering] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (isRegistering) {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ email, password, role }),
        })
        if (!res.ok) throw new Error('Registration failed')
        showToast('Account created â€” you can sign in now', 'success')
        setIsRegistering(false)
      } else {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ email, password }),
        })
        if (!res.ok) throw new Error('Invalid credentials')
        const data = await res.json()
        login(data.access_token, data.role, data.email)
        showToast('Signed in', 'success')
        navigate(data.role === 'instructor' ? '/dashboard' : '/join')
      }
    } catch (err) {
      setError(err.message)
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-[80vh] flex items-center justify-center'>
      <div className='card w-full max-w-md'>
        <div className='text-center mb-8'>
          <div className='w-16 h-16 bg-apple-blue rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-apple'>
            <GraduationCap className='w-8 h-8 text-white' />
          </div>
          <h1 className='title-large mb-2'>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
          <p className='text-body'>{isRegistering ? 'Start creating quizzes' : 'Sign in to continue'}</p>
        </div>

        {error && (
          <div className='bg-apple-red/10 text-apple-red px-4 py-3 rounded-xl mb-6 text-sm'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='relative'>
            <Mail className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-apple-gray' />
            <input type='email' placeholder='Email address' value={email} onChange={(e) => setEmail(e.target.value)} className='input-field pl-12' required />
          </div>

          <div className='relative'>
            <Lock className='absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-apple-gray' />
            <input type='password' placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)} className='input-field pl-12' required />
          </div>

          {isRegistering && (
            <div className='flex gap-3 p-1 bg-apple-gray-6 rounded-xl'>
              <button type='button' onClick={() => setRole('student')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${role === 'student' ? 'bg-white text-apple-black shadow-sm' : 'text-apple-gray hover:text-apple-black'
                }`}>
                <UserCircle className='w-4 h-4 inline mr-2' /> Student
              </button>
              <button type='button' onClick={() => setRole('instructor')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${role === 'instructor' ? 'bg-white text-apple-black shadow-sm' : 'text-apple-gray hover:text-apple-black'
                }`}>
                <GraduationCap className='w-4 h-4 inline mr-2' /> Instructor
              </button>
            </div>
          )}

          <button type='submit' disabled={loading} className='btn-primary w-full mt-6'>
            {loading ? <Loader2 className='w-5 h-5 animate-spin mx-auto' /> : isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <p className='text-center mt-6 text-sm text-apple-gray'>
          {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button onClick={() => setIsRegistering(!isRegistering)} className='text-apple-blue font-medium hover:underline'>
            {isRegistering ? 'Sign In' : 'Register'}
          </button>
        </p>
      </div>
    </div>
  )
}
