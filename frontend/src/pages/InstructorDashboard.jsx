import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import DashboardSidebar from '../components/DashboardSidebar'

export default function InstructorDashboard() {
  const [quizzes, setQuizzes] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { showToast } = useToast()

  useEffect(() => {
    fetchQuizzes()
  }, [])

  const fetchQuizzes = async () => {
    try {
      const res = await fetch('/api/instructor/quizzes', { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } })
      if (!res.ok) throw new Error('Failed to load quizzes')
      const data = await res.json()
      setQuizzes(data)
    } catch (err) {
      console.error(err)
      showToast('Failed to load quizzes', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white transition-colors duration-200">
      <DashboardSidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-y-auto">
        <div className="p-6 md:p-10 w-full flex flex-col gap-8">

          {/* Header & Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-[#111418] dark:text-white tracking-tight text-3xl font-bold leading-tight">Dashboard</h1>
              <p className="text-[#617589] dark:text-gray-400 text-base font-normal mt-1">Good morning! Here's what's happening today.</p>
            </div>
            <button
              onClick={() => navigate('/create-session')}
              className="flex items-center justify-center gap-2 rounded-xl h-12 px-6 bg-primary hover:bg-blue-600 shadow-lg hover:shadow-xl transition-all text-white text-base font-bold leading-normal tracking-[0.015em]"
            >
              <span className="material-symbols-outlined text-xl">auto_awesome</span>
              <span className="truncate">Create AI Quiz</span>
            </button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-gray-700 shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-[#617589] dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Active Sessions</p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">podium</span>
              </div>
              <div className="flex items-end gap-2 mt-2">
                <p className="text-[#111418] dark:text-white tracking-tight text-3xl font-bold leading-tight">2</p>
                <span className="text-[#078838] bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded text-xs font-medium mb-1">+1 today</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-gray-700 shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-[#617589] dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Total Participation</p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">group</span>
              </div>
              <div className="flex items-end gap-2 mt-2">
                <p className="text-[#111418] dark:text-white tracking-tight text-3xl font-bold leading-tight">1,245</p>
                <span className="text-[#078838] bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded text-xs font-medium mb-1">+12% vs last week</span>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl p-6 bg-white dark:bg-[#1a2632] border border-[#dbe0e6] dark:border-gray-700 shadow-sm">
              <div className="flex justify-between items-center">
                <p className="text-[#617589] dark:text-gray-400 text-sm font-medium uppercase tracking-wider">Avg. Class Score</p>
                <span className="material-symbols-outlined text-primary bg-primary/10 p-1.5 rounded-lg">analytics</span>
              </div>
              <div className="flex items-end gap-2 mt-2">
                <p className="text-[#111418] dark:text-white tracking-tight text-3xl font-bold leading-tight">86%</p>
                <span className="text-[#078838] bg-green-50 dark:bg-green-900/30 px-1.5 py-0.5 rounded text-xs font-medium mb-1">+3% vs last week</span>
              </div>
            </div>
          </div>

          {/* Active Session Card (Hardcoded for Demo) */}
          <div className="w-full">
            <div className="flex flex-col lg:flex-row rounded-xl overflow-hidden bg-white dark:bg-[#1a2632] shadow-[0_2px_8px_rgba(0,0,0,0.08)] border border-[#dbe0e6] dark:border-gray-700">
              {/* Left: Info & Control */}
              <div className="flex flex-col p-8 gap-6 flex-1 justify-center relative z-10">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="animate-pulse w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="text-green-600 dark:text-green-400 font-bold text-sm tracking-wide uppercase">Live Now</span>
                  </div>
                  <h2 className="text-[#111418] dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em]">Biology 101: Cell Structure</h2>
                  <p className="text-[#617589] dark:text-gray-400 text-lg font-normal mt-2">Unit 4 Review • 20 Questions</p>
                </div>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                      <span className="material-symbols-outlined">person_add</span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[#111418] dark:text-white">24</p>
                      <p className="text-xs text-[#617589] dark:text-gray-500 font-medium uppercase">Joined</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg text-primary">
                      <span className="material-symbols-outlined">timer</span>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[#111418] dark:text-white">05:00</p>
                      <p className="text-xs text-[#617589] dark:text-gray-500 font-medium uppercase">Remaining</p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-2">
                  <button className="flex-1 max-w-[200px] cursor-pointer items-center justify-center rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold shadow-md hover:bg-blue-600 transition-colors">
                    Start Quiz
                  </button>
                  <button className="cursor-pointer items-center justify-center rounded-lg h-10 px-4 border border-[#dbe0e6] dark:border-gray-600 text-[#111418] dark:text-white hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                    Settings
                  </button>
                </div>
              </div>

              {/* Right: Join Info (QR & PIN) */}
              <div className="bg-[#1380ec] dark:bg-blue-900/40 p-8 flex flex-col md:flex-row lg:flex-col xl:flex-row items-center justify-center gap-8 min-w-[320px] text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="bg-white p-3 rounded-xl shadow-lg relative z-10 shrink-0">
                  <img alt="QR Code" className="w-32 h-32 md:w-40 md:h-40" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNJ3HZJl7FzOsfVde5-Nw3StvaS5KzYhQGL9aUdjVzwFctcbKZa6JfA7i_Af1P98p0Ur_chYd10D49ztNVCFivs7aNms9HH-U3u5oOYYeXMLq9x_aUDqfGi73FBHI2uGo1UZ176XPNDNQCjmYOPUNMLuA6ut6XIRtjsOdpA24g3NX-4jHlC24nsb_3uSCbtZBvYYBS7dCv1fiaACs_ns7pwyQu2X1ts5CAkSc3f5gFKPgO7-4_kP4Y353UdCLZdIxOKnGzDd2mG-sa" />
                </div>
                <div className="flex flex-col items-center lg:items-start relative z-10">
                  <p className="text-blue-100 text-sm font-medium uppercase tracking-widest mb-1">Join at qzmaker.com</p>
                  <div className="flex flex-col">
                    <span className="text-blue-200 text-xs font-medium uppercase">Game PIN</span>
                    <span className="text-5xl font-black tracking-widest font-mono">492 581</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent History */}
          <div className="flex flex-col gap-4 pb-10">
            <div className="flex items-center justify-between">
              <h3 className="text-[#111418] dark:text-white text-xl font-bold">Recent Quizzes</h3>
              <button
                onClick={() => fetchQuizzes()}
                className="text-sm font-medium text-primary hover:text-blue-700 flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-sm">refresh</span> Refresh
              </button>
            </div>

            <div className="flex overflow-hidden rounded-xl border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-[#1a2632] shadow-sm flex-1">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-800/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-[#617589] dark:text-gray-400 text-xs font-bold uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-[#617589] dark:text-gray-400 text-xs font-bold uppercase tracking-wider">Quiz Title</th>
                    <th className="px-6 py-4 text-center text-[#617589] dark:text-gray-400 text-xs font-bold uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-right text-[#617589] dark:text-gray-400 text-xs font-bold uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dbe0e6] dark:divide-gray-700">
                  {loading ? (
                    <tr><td colSpan="4" className="text-center py-8">Loading...</td></tr>
                  ) : quizzes.length === 0 ? (
                    <tr><td colSpan="4" className="text-center py-8 text-gray-500">No quizzes found. Create one!</td></tr>
                  ) : (
                    quizzes.map((quiz) => (
                      <tr key={quiz.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors group/row">
                        <td className="px-6 py-4 text-sm text-[#617589] dark:text-gray-400">
                          {new Date(quiz.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-[#111418] dark:text-white">
                          {quiz.title}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${quiz.status === 'published' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
                            }`}>
                            {quiz.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => navigate(`/create-session?quizId=${quiz.id}`)}
                            className="bg-primary/10 hover:bg-primary/20 text-primary p-2 rounded-lg transition-colors mr-2"
                            title="Launch Quiz"
                          >
                            <span className="material-symbols-outlined text-[20px]">play_arrow</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
