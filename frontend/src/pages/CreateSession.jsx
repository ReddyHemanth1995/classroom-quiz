import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import DashboardSidebar from '../components/DashboardSidebar'

export default function CreateSession() {
  const [topic, setTopic] = useState('')
  const [difficulty, setDifficulty] = useState('Medium')
  const [timePerQuestion, setTimePerQuestion] = useState(45)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { showToast } = useToast()

  const handleCreate = async () => {
    if (!topic.trim()) {
      showToast('Please enter a topic', 'error')
      return
    }

    setLoading(true)
    try {
      // Create quiz
      const res = await fetch('/api/details_quiz_gen', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          topic,
          difficulty,
          question_count: 10 // Hardcoded for now as per design
        })
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.detail || 'Failed to generate quiz')
      }

      const data = await res.json() // { quiz_id: ... }
      showToast('Quiz generated successfully!', 'success')
      navigate(`/lobby/${data.quiz_id}`) // Redirect to lobby (which we will build next)

    } catch (err) {
      console.error(err)
      showToast(err.message, 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200">
      <DashboardSidebar />

      <main className="flex-1 flex flex-col h-full overflow-y-auto relative z-10">
        <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-br from-[#f6f7f8] to-[#e8ebed] dark:from-[#101922] dark:to-[#0a1016]">
          <div className="w-full max-w-[640px] bg-white dark:bg-[#1e293b] rounded-[32px] shadow-2xl overflow-hidden border border-white/50 dark:border-gray-700 flex flex-col animate-in fade-in zoom-in duration-300">

            {/* Header */}
            <div className="h-36 bg-gradient-to-r from-blue-600 to-indigo-600 relative flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }}></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <button onClick={() => navigate('/dashboard')} className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20 group" title="Exit">
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
              <div className="flex flex-col items-center gap-3 relative z-10 mt-2">
                <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl shadow-inner border border-white/30">
                  <span className="material-symbols-outlined text-white text-4xl">auto_awesome</span>
                </div>
                <h2 className="text-white text-2xl font-bold tracking-tight">Create AI Quiz</h2>
              </div>
            </div>

            {/* Form */}
            <div className="p-8 md:p-10 flex flex-col gap-8">

              {/* Topic Input */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#111418] dark:text-gray-200 ml-1">Topic</label>
                <div className="relative group">
                  <input
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-14 pl-12 pr-4 bg-gray-50 dark:bg-gray-800/50 border border-gray-300 dark:border-gray-600 rounded-xl text-base text-[#111418] dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-primary focus:border-primary transition-all shadow-sm outline-none"
                    placeholder="e.g. Photosynthesis, Ancient Rome, Calculus"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 ml-1">The AI will generate questions based on this topic.</p>
              </div>

              {/* Difficulty Selection */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-[#111418] dark:text-gray-200 ml-1">Difficulty Level</label>
                <div className="bg-gray-100 dark:bg-gray-800 p-1.5 rounded-xl flex gap-1 border border-gray-200 dark:border-gray-700">
                  {['Easy', 'Medium', 'Hard'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${difficulty === level
                          ? 'text-primary bg-white dark:bg-gray-700 shadow-sm shadow-gray-200 dark:shadow-none ring-1 ring-black/5 dark:ring-white/5 font-bold flex items-center justify-center gap-2'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-white/50 dark:hover:bg-gray-700'
                        }`}
                    >
                      {difficulty === level && <span className="material-symbols-outlined text-lg">check</span>}
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slider */}
              <div className="flex flex-col gap-4">
                <div className="flex justify-between items-end">
                  <label className="text-sm font-bold text-[#111418] dark:text-gray-200 ml-1">Time per Question</label>
                  <span className="text-primary font-bold bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/30 px-3 py-1 rounded-lg text-sm tabular-nums">{timePerQuestion}s</span>
                </div>
                <div className="relative py-2">
                  <div className="absolute top-1/2 left-0 w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full -translate-y-1/2"></div>
                  <div
                    className="absolute top-1/2 left-0 h-1.5 bg-primary rounded-full -translate-y-1/2 z-0"
                    style={{ width: `${((timePerQuestion - 15) / (120 - 15)) * 100}%` }}
                  ></div>
                  <input
                    className="relative w-full z-10 h-1.5 opacity-0 cursor-pointer"
                    max="120" min="15" step="5" type="range"
                    value={timePerQuestion}
                    onChange={(e) => setTimePerQuestion(Number(e.target.value))}
                  />
                  <div
                    className="absolute top-1/2 w-6 h-6 bg-white border-4 border-primary rounded-full shadow-md -translate-y-1/2 -translate-x-1/2 z-20 pointer-events-none transition-all"
                    style={{ left: `${((timePerQuestion - 15) / (120 - 15)) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-medium text-gray-400 px-1">
                  <span>15s</span>
                  <span>2 min</span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleCreate}
                disabled={loading}
                className="group relative w-full h-14 mt-4 bg-primary hover:bg-blue-600 active:bg-blue-700 text-white rounded-xl shadow-lg hover:shadow-primary/30 transition-all duration-200 flex items-center justify-center gap-2 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {!loading && <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10"></div>}
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-2xl group-hover:rotate-12 transition-transform">auto_awesome</span>
                    <span className="text-lg font-bold tracking-wide">Generate Quiz</span>
                  </>
                )}
              </button>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 dark:bg-gray-800/50 px-8 py-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-gray-400 text-sm">info</span>
              <p className="text-xs text-gray-500 dark:text-gray-400">Generates 10-15 multiple choice questions automatically.</p>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  )
}
