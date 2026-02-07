import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Results() {
  const { attemptId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchResults()
  }, [attemptId])

  const fetchResults = async () => {
    try {
      const res = await fetch(`/api/attempts/${attemptId}`, {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })
      const data = await res.json()
      setResults(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background-light dark:bg-background-dark">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!results) return <div className="text-center py-20 dark:text-white">Results not found</div>

  // Locked state
  if (results.status === 'pending_release') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white p-6">
        <div className="w-full max-w-md text-center bg-white dark:bg-[#1a2632] p-8 rounded-2xl border border-[#dbe0e6] dark:border-gray-700 shadow-sm">
          <div className="size-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="material-symbols-outlined text-gray-500 text-3xl">lock</span>
          </div>
          <h2 className="text-2xl font-bold mb-2">Results Locked</h2>
          <p className="text-[#617589] dark:text-gray-400 mb-6">Your instructor hasn't released the detailed results yet.</p>

          <div className="bg-primary/5 rounded-xl p-4 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Your Score</span>
            <div className="text-4xl font-black text-[#111418] dark:text-white mt-1">{results.score} / {results.total}</div>
          </div>

          <button onClick={() => navigate('/student-dashboard')} className="w-full bg-white dark:bg-gray-800 border border-[#dbe0e6] dark:border-gray-700 text-[#111418] dark:text-white font-bold py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">arrow_back</span>
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  const percentage = Math.round((results.score / results.total) * 100)
  const isPass = percentage >= 60

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white flex flex-col md:flex-row overflow-hidden">

      {/* Sidebar (Navigation) - Hidden on mobile, adapted from StudentDashboard */}
      <aside className="w-64 bg-surface-light dark:bg-surface-dark border-r border-[#dbe0e6] dark:border-gray-800 hidden md:flex flex-col shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="size-8 bg-primary rounded-full"></div>
            <span className="font-bold text-lg">Qz Maker</span>
          </div>
          <button onClick={() => navigate('/student-dashboard')} className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#617589] dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors w-full text-left">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-medium">Dashboard</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto relative">
        {/* Header with Confetti effect (simulated with CSS/Image) */}
        <div className="relative bg-white dark:bg-[#1a2632] border-b border-[#dbe0e6] dark:border-gray-700 p-8 md:p-12 overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <span className="material-symbols-outlined text-9xl text-primary">celebration</span>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-gray-100 dark:bg-gray-800 text-[#617589] dark:text-gray-400 text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Quiz Completed</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Great job, {user?.name || 'Student'}!</h1>
              <p className="text-[#617589] dark:text-gray-400">You've completed the quiz. check your performance below.</p>
            </div>

            {/* Score Card */}
            <div className="bg-surface-light dark:bg-surface-dark border border-[#dbe0e6] dark:border-gray-700 rounded-2xl p-6 shadow-sm flex flex-col items-center min-w-[200px]">
              <span className="text-xs font-bold uppercase tracking-wider text-[#617589] dark:text-gray-400 mb-2">Total Score</span>
              <div className={`text-5xl font-black mb-1 ${isPass ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
                {percentage}%
              </div>
              <span className="text-sm font-medium text-[#111418] dark:text-white">{results.score} out of {results.total}</span>
            </div>
          </div>
        </div>

        <div className="p-6 md:p-10 w-full flex flex-col gap-8">
          {/* Detailed Review */}
          <div>
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">fact_check</span>
              Question Review
            </h3>

            <div className="flex flex-col gap-4">
              {results.questions?.map((q, idx) => {
                const isCorrect = q.your_answer === q.correct_index
                const isSkipped = q.your_answer === null || q.your_answer === undefined

                return (
                  <div key={idx} className="bg-white dark:bg-[#1a2632] rounded-xl border border-[#dbe0e6] dark:border-gray-700 shadow-sm overflow-hidden text-left">
                    <div className={`p-4 border-l-4 ${isCorrect ? 'border-green-500' : isSkipped ? 'border-gray-400' : 'border-red-500'} flex md:items-start gap-4`}>
                      <div className={`shrink-0 size-8 rounded-full flex items-center justify-center text-white font-bold text-sm mt-1
                           ${isCorrect ? 'bg-green-500' : isSkipped ? 'bg-gray-400' : 'bg-red-500'}
                         `}>
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-base md:text-lg font-bold text-[#111418] dark:text-white mb-3">{q.text}</h4>

                        <div className="flex flex-col gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = q.your_answer === optIdx
                            const isCorrectOpt = q.correct_index === optIdx

                            let itemClass = "border-transparent bg-gray-50 dark:bg-gray-800/50 text-[#617589] dark:text-gray-400"
                            if (isCorrectOpt) itemClass = "border-green-500 bg-green-50 dark:bg-green-900/10 text-green-700 dark:text-green-400 font-bold"
                            else if (isSelected && !isCorrectOpt) itemClass = "border-red-500 bg-red-50 dark:bg-red-900/10 text-red-700 dark:text-red-400 font-bold"

                            return (
                              <div key={optIdx} className={`px-4 py-3 rounded-lg border flex items-center justify-between text-sm ${itemClass}`}>
                                <div className="flex items-center gap-3">
                                  <span className="font-mono opacity-70">{String.fromCharCode(65 + optIdx)}.</span>
                                  <span>{opt}</span>
                                </div>
                                {isCorrectOpt && <span className="material-symbols-outlined text-lg">check_circle</span>}
                                {isSelected && !isCorrectOpt && <span className="material-symbols-outlined text-lg">cancel</span>}
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex justify-center pt-8">
            <button onClick={() => navigate('/student-dashboard')} className="flex items-center gap-2 bg-[#111418] dark:bg-white text-white dark:text-[#111418] px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">
              <span className="material-symbols-outlined">home</span>
              Back to Dashboard
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
