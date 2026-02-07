import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const [isRegistering, setIsRegistering] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const { login } = useAuth()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (isRegistering) {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ email, password, role }),
        })
        if (!res.ok) throw new Error('Registration failed')
        showToast('Account created — you can sign in now', 'success')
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
        navigate(data.role === 'instructor' ? '/dashboard' : '/student-dashboard')
      }
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full min-h-screen flex font-display bg-[#f6f7f8] text-[#111418]">
      {/* Left Column - Graphic (Fixed on Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-3/5 bg-white items-center justify-center p-8 xl:p-12 relative min-h-screen">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8 opacity-90">
            <svg className="w-full h-auto max-h-[60vh] mx-auto" fill="none" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
              {/* Graphic paths kept same */}
              <path d="M50 500 L750 500 M100 150 L100 500 M700 150 L700 500" stroke="black" strokeLinecap="round" strokeWidth="2"></path>
              <rect height="250" stroke="black" strokeDasharray="4 4" strokeWidth="1.5" width="200" x="150" y="100"></rect>
              <circle cx="200" cy="420" r="15" stroke="black" strokeWidth="2"></circle>
              <path d="M185 450 Q200 480 215 450 L230 490 H170 L185 450" stroke="black" strokeWidth="2"></path>
              <rect fill="black" height="5" width="60" x="170" y="440"></rect>
              <circle cx="400" cy="400" r="15" stroke="black" strokeWidth="2"></circle>
              <path d="M385 430 Q400 460 415 430 L430 470 H370 L385 430" stroke="black" strokeWidth="2"></path>
              <rect fill="black" height="5" width="60" x="370" y="420"></rect>
              <circle cx="600" cy="420" r="15" stroke="black" strokeWidth="2"></circle>
              <path d="M585 450 Q600 480 615 450 L630 490 H570 L585 450" stroke="black" strokeWidth="2"></path>
              <rect fill="black" height="5" width="60" x="570" y="440"></rect>
              <rect height="120" stroke="black" strokeWidth="2" width="200" x="300" y="120"></rect>
              <path d="M310 140 H490 M310 160 H450 M310 180 H470" opacity="0.5" stroke="black" strokeWidth="1"></path>
              <text fill="black" fontSize="14" fontWeight="bold" x="350" y="210">Qz Maker</text>
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Empowering Modern Learning</h2>
          <p className="text-gray-500 max-w-md mx-auto">Create, share, and track quizzes seamlessly with our educational platform designed for the future of classrooms.</p>
        </div>
      </div>

      <div className="hidden lg:block w-[1px] min-h-screen bg-gray-200 shrink-0"></div>

      {/* Right Column - Form */}
      <main className="w-full lg:w-1/2 xl:w-2/5 flex flex-col justify-center items-center p-6 md:p-12 overflow-y-auto min-h-screen bg-white lg:bg-[#f6f7f8]">
        <div className="w-full max-w-md space-y-8 py-12 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-3 mb-8 justify-center lg:justify-start">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-xl size-12 shadow-sm bg-blue-500"
              ></div>
              <h1 className="text-[#111418] text-2xl font-bold tracking-tight">Qz Maker</h1>
            </div>
            <h2 className="text-3xl font-bold text-gray-900">{isRegistering ? 'Create Account' : 'Welcome back'}</h2>
            <p className="mt-2 text-gray-500">
              {isRegistering ? 'Enter details to start creating.' : 'Please enter your details to sign in.'}
            </p>
          </div>

          <div className="flex p-1 bg-gray-100 rounded-2xl">
            <button
              onClick={() => setRole('instructor')}
              type="button"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${role === 'instructor'
                ? 'bg-white shadow-sm text-primary ring-1 ring-black/5'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
            >
              <span className="material-symbols-outlined text-xl">school</span>
              Instructor
            </button>
            <button
              onClick={() => setRole('student')}
              type="button"
              className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${role === 'student'
                ? 'bg-white shadow-sm text-primary ring-1 ring-black/5'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                }`}
            >
              <span className="material-symbols-outlined text-xl">person</span>
              Student
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">mail</span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@school.edu"
                  className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-[#111418]"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block text-sm font-medium text-gray-700" htmlFor="password">Password</label>
                {!isRegistering && <a className="text-xs font-semibold text-primary hover:underline" href="#">Forgot password?</a>}
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">lock</span>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-[#111418]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <span className="material-symbols-outlined text-xl">
                    {showPassword ? 'visibility' : 'visibility_off'}
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-center">
              <input id="remember" type="checkbox" className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded cursor-pointer" />
              <label className="ml-2 block text-sm text-gray-600 cursor-pointer" htmlFor="remember">Remember me for 30 days</label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2 text-base active:scale-[0.98]"
            >
              {loading ? 'Processing...' : (isRegistering ? 'Create Account' : 'Sign In')}
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </form>

          <div className="pt-6 text-center">
            <p className="text-sm text-gray-500">
              {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
              <button
                type="button"
                onClick={() => setIsRegistering(!isRegistering)}
                className="font-bold text-primary hover:underline"
              >
                {isRegistering ? 'Sign in' : 'Sign up for free'}
              </button>
            </p>
          </div>

          <div className="flex items-center justify-center gap-6 pt-4 grayscale opacity-50">
            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Privacy Policy</span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Terms of Service</span>
            <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Help Center</span>
          </div>
        </div>
      </main>
    </div>
  )
}
