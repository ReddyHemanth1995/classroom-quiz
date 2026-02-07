import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import StudentSidebar from '../components/StudentSidebar'

export default function StudentDashboard() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const [pin, setPin] = useState('')
    const { showToast } = useToast()

    const [fact, setFact] = useState(null)
    const [loadingFact, setLoadingFact] = useState(true)

    useEffect(() => {
        // Fetch random AI fact on mount
        const fetchFact = async () => {
            try {
                const topics = ['science', 'history', 'space', 'math', 'nature', 'technology']
                const randomTopic = topics[Math.floor(Math.random() * topics.length)]

                const res = await fetch(`/api/fun-fact?topic=${randomTopic}`)
                if (res.ok) {
                    const data = await res.json()
                    setFact(data)
                }
            } catch (error) {
                console.error("Failed to load fact", error)
            } finally {
                setLoadingFact(false)
            }
        }
        fetchFact()
    }, [])

    const handleJoin = (e) => {
        e.preventDefault()
        if (!pin) return showToast('Please enter a PIN', 'error')
        navigate(`/join?pin=${pin}`)
    }

    const handlePractice = () => {
        showToast('AI Practice Mode check coming soon!', 'info')
    }

    return (
        <div className="flex min-h-screen bg-[#F7F9FB] font-sans text-[#111418]">
            <StudentSidebar />

            <main className="flex-1 md:ml-64 p-8 md:p-12">
                <div className="max-w-[1200px] mx-auto flex flex-col gap-8">

                    {/* Header */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-[#111418] tracking-tight text-3xl font-bold">Welcome back, Alex!</h2>
                            <p className="text-[#637588] text-base">Ready to learn something new today?</p>
                        </div>
                        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#E6E8EB] shadow-sm">
                            <span className="material-symbols-outlined text-orange-500 icon-fill text-lg">local_fire_department</span>
                            <span className="font-bold text-[#111418] text-sm">12 Day Streak</span>
                        </div>
                    </div>

                    {/* Fun Fact Hero Card */}
                    {loadingFact ? (
                        <div className="w-full h-64 md:h-72 rounded-3xl bg-gray-200 animate-pulse"></div>
                    ) : fact && (
                        <div className="relative w-full h-64 md:h-72 rounded-3xl overflow-hidden shadow-sm group">
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${fact.image})` }}
                            ></div>

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

                            {/* Content */}
                            <div className="relative h-full flex flex-col justify-center px-8 md:px-12 max-w-2xl">
                                <span className="w-fit bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-md mb-3 uppercase tracking-wider">
                                    Daily Fact
                                </span>
                                <h3 className="text-white text-3xl md:text-4xl font-bold mb-4 leading-tight">
                                    {fact.title}
                                </h3>
                                <p className="text-gray-200 text-base md:text-lg mb-6 leading-relaxed line-clamp-3">
                                    {fact.text}
                                </p>
                                <button className="w-fit bg-white text-blue-600 hover:bg-gray-100 font-bold px-6 py-3 rounded-xl transition-colors flex items-center gap-2">
                                    Read More
                                    <span className="material-symbols-outlined text-lg">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Main Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Join Live Session */}
                        <div className="bg-white p-6 rounded-2xl border border-[#E6E8EB] flex flex-col shadow-sm">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
                                    <span className="material-symbols-outlined icon-fill">cast_for_education</span>
                                </div>
                                <h3 className="text-lg font-bold text-[#111418]">Join Live Session</h3>
                            </div>
                            <p className="text-[#637588] text-sm mb-6 flex-1">Enter the code provided by your teacher to join a live quiz instantly.</p>

                            <div className="space-y-4">
                                <div className="relative">
                                    <label className="text-xs font-bold text-[#111418] ml-1 mb-1 block">Enter 6-digit PIN</label>
                                    <div className="relative">
                                        <input
                                            value={pin}
                                            onChange={(e) => setPin(e.target.value)}
                                            className="w-full bg-white border border-[#D5D7DA] text-[#111418] text-lg tracking-widest font-mono rounded-xl px-4 py-3 focus:border-apple-blue focus:ring-4 focus:ring-blue-50 outline-none transition-all placeholder:text-gray-300"
                                            placeholder="000 000"
                                        />
                                        <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">qr_code_scanner</span>
                                    </div>
                                </div>
                                <button onClick={handleJoin} className="w-full bg-apple-blue hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm active:scale-[0.98]">
                                    Join Now
                                </button>
                            </div>
                        </div>

                        {/* AI Practice Hub */}
                        <div className="bg-white p-6 rounded-2xl border border-[#E6E8EB] flex flex-col shadow-sm via-purple-50/30">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="bg-purple-100 p-2.5 rounded-xl text-purple-600">
                                    <span className="material-symbols-outlined icon-fill">auto_awesome</span>
                                </div>
                                <h3 className="text-lg font-bold text-[#111418]">AI Practice Hub</h3>
                            </div>
                            <p className="text-[#637588] text-sm mb-6 flex-1">Generate custom practice questions on any topic instantly using AI.</p>

                            <div className="space-y-4">
                                <div className="relative">
                                    <label className="text-xs font-bold text-[#111418] ml-1 mb-1 block">Topic or Subject</label>
                                    <div className="relative">
                                        <input
                                            className="w-full bg-white border border-[#D5D7DA] text-[#111418] rounded-xl pl-4 pr-12 py-3 focus:border-purple-500 focus:ring-4 focus:ring-purple-50 outline-none transition-all placeholder:text-gray-400"
                                            placeholder="e.g., Photosynthesis, WWII..."
                                        />
                                        <button
                                            onClick={handlePractice}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 bg-purple-600 hover:bg-purple-700 text-white p-1.5 rounded-lg transition-all shadow-sm cursor-pointer"
                                        >
                                            <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex gap-2 flex-wrap">
                                    {['Algebra', 'Chemistry', 'Literature'].map((tag) => (
                                        <span key={tag} className="px-3 py-1 bg-gray-100 text-[#637588] text-xs font-bold rounded-full border border-transparent hover:border-gray-300 cursor-pointer transition-colors">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Your Subjects */}
                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-[#111418]">Your Subjects</h3>
                            <button className="text-sm font-bold text-apple-blue hover:underline">View All</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { icon: 'functions', label: 'Mathematics', color: 'text-orange-500', bg: 'bg-orange-50' },
                                { icon: 'science', label: 'Chemistry', color: 'text-blue-500', bg: 'bg-blue-50' },
                                { icon: 'public', label: 'Geography', color: 'text-green-500', bg: 'bg-green-50' },
                            ].map((sub, i) => (
                                <div key={i} className={`h-40 ${sub.bg} rounded-2xl flex items-center justify-center relative overflow-hidden group cursor-pointer border border-transparent hover:border-${sub.color.split('-')[1]}-200 transition-all`}>
                                    {/* Simple pattern */}
                                    {i === 0 && <span className="absolute text-[120px] opacity-5 font-serif font-bold text-orange-900 rotate-12">Σ</span>}
                                    {i === 1 && <span className="absolute -right-4 -bottom-4 material-symbols-outlined text-[100px] text-blue-200 opacity-20">science</span>}
                                    {i === 2 && <span className="absolute -left-4 -top-4 material-symbols-outlined text-[100px] text-green-200 opacity-20">public</span>}

                                    <div className="flex items-center gap-4 relative z-10">
                                        <span className={`material-symbols-outlined text-[48px] ${sub.color}`}>{sub.icon}</span>
                                        <span className={`material-symbols-outlined text-[32px] text-[#111418] opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300`}>arrow_forward</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
