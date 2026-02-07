import React, { useEffect, useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import DashboardSidebar from '../components/DashboardSidebar'

export default function InstructorLiveQuiz() {
    const { sessionId } = useParams()
    const navigate = useNavigate()
    const [session, setSession] = useState(null)
    const [currentQuestion, setCurrentQuestion] = useState(null)
    const [stats, setStats] = useState({})
    const [participants, setParticipants] = useState([])
    const [wsState, setWsState] = useState('connecting')
    const ws = useRef(null)

    useEffect(() => {
        fetchSession()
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
            setCurrentQuestion(data.current_question) // current_question object from backend
        } catch (err) {
            console.error(err)
        }
    }

    const connectWebSocket = () => {
        const token = localStorage.getItem('token')
        ws.current = new WebSocket(`ws://localhost:8000/ws/session/${sessionId}?token=${token}`)

        ws.current.onopen = () => setWsState('connected')
        ws.current.onmessage = (event) => {
            const data = JSON.parse(event.data)
            if (data.type === 'question_change') {
                setCurrentQuestion(data.question)
                setStats({}) // Reset stats for new question
            } else if (data.type === 'stats_update') {
                setStats(data.stats) // { option_id: count, ... }
            } else if (data.type === 'participant_update') {
                // If backend sends participant list updates
                // setParticipants(data.participants) 
            } else if (data.type === 'quiz_ended') {
                navigate(`/results/${sessionId}`) // Or dashboard
            }
        }
    }

    const handleNext = async () => {
        try {
            await fetch(`/api/sessions/${sessionId}/next`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
            })
        } catch (err) {
            console.error(err)
        }
    }

    const handleEnd = async () => {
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

    // Calculate percentages for option stats
    const totalVotes = Object.values(stats).reduce((a, b) => a + b, 0) || 0
    const getPercentage = (optionId) => {
        if (totalVotes === 0) return 0
        return Math.round(((stats[optionId] || 0) / totalVotes) * 100)
    }

    if (!session) return <div className="flex h-screen items-center justify-center">Loading...</div>

    // Mock colors for options (A, B, C, D)
    const optionColors = [
        { bg: 'bg-red-500', bgLight: 'bg-red-50', border: 'hover:border-red-500', text: 'text-red-600' },
        { bg: 'bg-blue-500', bgLight: 'bg-blue-50', border: 'hover:border-blue-500', text: 'text-blue-600' },
        { bg: 'bg-amber-500', bgLight: 'bg-amber-50', border: 'hover:border-amber-500', text: 'text-amber-600' },
        { bg: 'bg-emerald-500', bgLight: 'bg-emerald-50', border: 'hover:border-emerald-500', text: 'text-emerald-600' },
    ]

    return (
        <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display text-[#111418] dark:text-white">
            <DashboardSidebar />

            <main className="flex-1 flex flex-col h-screen overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Header */}
                <header className="h-16 bg-white dark:bg-[#1a2632] border-b border-[#dbe0e6] dark:border-gray-700 flex items-center justify-between px-6 shrink-0 z-20">
                    <div className="flex items-center gap-3">
                        <span className={`w-2.5 h-2.5 rounded-full animate-pulse ${wsState === 'connected' ? 'bg-red-500' : 'bg-gray-400'}`}></span>
                        <h2 className="text-[#111418] dark:text-white text-sm md:text-base font-bold uppercase tracking-wider">Live: {session.quiz_title || 'Quiz'}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex flex-col items-end">
                            <span className="text-xs text-[#617589] dark:text-gray-400 font-medium">Join Code</span>
                            <span className="text-lg font-mono font-bold text-[#111418] dark:text-white">{session.pin}</span>
                        </div>
                        <button onClick={() => document.documentElement.requestFullscreen()} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-[#617589] dark:text-gray-400">
                            <span className="material-symbols-outlined">fullscreen</span>
                        </button>
                        <button onClick={handleEnd} className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                            End Quiz
                        </button>
                    </div>
                </header>

                <div className="flex-1 flex overflow-hidden">
                    {/* Main Question Area */}
                    <div className="flex-1 flex flex-col relative overflow-y-auto p-4 md:p-8 lg:p-10">
                        {currentQuestion ? (
                            <>
                                {/* Timer Bar & Question Info */}
                                <div className="w-full mx-auto mb-6 shrink-0 flex flex-col items-center">
                                    <div className="flex items-center justify-between w-full mb-2">
                                        <div className="bg-white dark:bg-[#1a2632] px-3 py-1 rounded-full shadow-sm border border-[#dbe0e6] dark:border-gray-700">
                                            <p className="text-xs font-bold text-[#617589] dark:text-gray-300 tracking-wide uppercase">Question</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg font-black text-[#111418] dark:text-white leading-none">--</span>
                                            {/* Timer would go here if synced */}
                                            <span className="text-xs uppercase font-bold text-[#617589] dark:text-gray-400">Sec</span>
                                        </div>
                                    </div>
                                    <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                        <div className="h-full bg-primary transition-all duration-1000 ease-linear rounded-full" style={{ width: '75%' }}></div>
                                    </div>
                                </div>

                                {/* Question Text */}
                                <div className="flex flex-col items-center justify-center mb-8 w-full mx-auto shrink-0">
                                    <h1 className="text-[#111418] dark:text-white text-xl md:text-2xl font-bold text-center leading-tight">
                                        {currentQuestion.text}
                                    </h1>
                                </div>

                                {/* Options with Stats */}
                                <div className="flex flex-col gap-3 w-full mx-auto shrink-0 pb-20">
                                    {currentQuestion.options && currentQuestion.options.map((opt, idx) => {
                                        const color = optionColors[idx % optionColors.length]
                                        const pct = getPercentage(opt.id)
                                        return (
                                            <div key={opt.id} className={`group relative overflow-hidden rounded-xl bg-white dark:bg-[#1a2632] border-2 border-transparent ${color.border} shadow-sm hover:shadow-md transition-all cursor-pointer h-14 md:h-16 flex flex-col justify-center`}>
                                                <div className={`absolute bottom-0 left-0 h-1 ${color.bgLight} dark:bg-opacity-20 w-full`}>
                                                    <div className={`h-full ${color.bg} transition-all duration-500`} style={{ width: `${pct}%` }}></div>
                                                </div>
                                                <div className="px-5 flex items-center gap-4 h-full relative z-10">
                                                    <div className={`flex items-center justify-center size-8 md:size-9 rounded-lg ${color.bg} text-white font-black text-base md:text-lg shadow-sm shrink-0`}>
                                                        {String.fromCharCode(65 + idx)}
                                                    </div>
                                                    <div className="flex flex-col justify-center">
                                                        <span className="text-sm md:text-base font-bold text-[#111418] dark:text-white">{opt.text}</span>
                                                    </div>
                                                    <div className={`ml-auto self-center ${color.bgLight} dark:bg-opacity-20 ${color.text} dark:text-opacity-80 px-2 py-0.5 rounded-md text-xs font-bold`}>
                                                        {pct}%
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>

                                {/* Next Button */}
                                <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 z-30">
                                    <button onClick={handleNext} className="flex items-center justify-center gap-3 bg-[#111418] dark:bg-white text-white dark:text-[#111418] hover:scale-105 transition-transform shadow-xl rounded-2xl h-14 md:h-16 pl-6 pr-8">
                                        <span className="text-base md:text-lg font-bold">Next Question</span>
                                        <span className="material-symbols-outlined text-2xl">arrow_forward</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="flex items-center justify-center h-full text-gray-500">Wait for question...</div>
                        )}
                    </div>

                    {/* Participant Sidebar (Right) */}
                    <div className="w-80 bg-white dark:bg-[#1a2632] border-l border-[#dbe0e6] dark:border-gray-700 flex flex-col shrink-0 z-20 hidden lg:flex">
                        <div className="p-5 border-b border-[#dbe0e6] dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/20 flex items-center justify-between">
                            <h3 className="font-bold text-[#111418] dark:text-white">Participants</h3>
                            <div className="bg-primary/10 text-primary px-2 py-0.5 rounded text-sm font-bold">{participants.length}</div>
                        </div>
                        <div className="flex-1 overflow-y-auto p-2">
                            <div className="flex flex-col gap-1">
                                {participants.length === 0 ? (
                                    <p className="text-center text-gray-400 py-4 text-sm">No activity yet</p>
                                ) : (
                                    participants.map((p, i) => (
                                        <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#f6f7f8] dark:hover:bg-gray-800 transition-colors">
                                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs">{p.name[0]}</div>
                                            <span className="text-sm font-medium text-[#111418] dark:text-white truncate flex-1">{p.name}</span>
                                            {/* Status icon could go here */}
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
