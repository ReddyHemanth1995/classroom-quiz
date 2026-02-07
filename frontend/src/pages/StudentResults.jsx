import React from 'react'
import { useNavigate } from 'react-router-dom'
import StudentSidebar from '../components/StudentSidebar'

export default function StudentResults() {
    const navigate = useNavigate()

    const recentResults = [
        { id: 1, title: 'Algebraic Equations & Roots', date: 'Oct 24, 2023', subject: 'Mathematics', score: '18/20', status: 'PASSED', statusColor: 'text-green-600 bg-green-50', icon: 'functions', iconBg: 'bg-orange-50 text-orange-400' },
        { id: 2, title: 'Cellular Biology & Mitosis', date: 'Oct 22, 2023', subject: 'Science', score: '15/20', status: 'PASSED', statusColor: 'text-green-600 bg-green-50', icon: 'science', iconBg: 'bg-blue-50 text-blue-400' },
        { id: 3, title: 'Industrial Revolution Effects', date: 'Oct 19, 2023', subject: 'History', score: '20/20', status: 'PERFECT', statusColor: 'text-green-600 bg-green-50', icon: 'account_balance', iconBg: 'bg-yellow-50 text-yellow-400' },
        { id: 4, title: 'Literary Devices in Poetry', date: 'Oct 15, 2023', subject: 'Literature', score: '12/20', status: 'AVERAGE', statusColor: 'text-orange-600 bg-orange-50', icon: 'edit_note', iconBg: 'bg-purple-50 text-purple-400' },
    ]

    const strengths = [
        { subject: 'History', value: 92, color: 'bg-orange-400' },
        { subject: 'Mathematics', value: 88, color: 'bg-orange-500' },
        { subject: 'Science', value: 76, color: 'bg-blue-500' },
    ]

    return (
        <div className="flex min-h-screen bg-[#F7F9FB] font-sans text-[#111418]">
            <StudentSidebar />

            <main className="flex-1 md:ml-64 p-8 flex flex-col md:flex-row gap-8">

                {/* Left Column: Results List */}
                <div className="flex-1 max-w-[800px]">
                    <div className="mb-10">
                        <h2 className="text-[32px] font-bold tracking-tight text-[#111418] mb-1">Your Results</h2>
                        <p className="text-[#637588] text-base">Track your performance across all completed quizzes.</p>
                    </div>

                    {/* Top Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                        <div className="bg-white p-6 rounded-[24px] border border-[#E6E8EB] flex items-center gap-6">
                            <div className="size-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-500">
                                <span className="material-symbols-outlined text-[32px]">query_stats</span>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-black text-gray-400 mb-1">AVERAGE SCORE</p>
                                <h3 className="text-3xl font-black text-[#111418]">84.5%</h3>
                            </div>
                        </div>
                        <div className="bg-white p-6 rounded-[24px] border border-[#E6E8EB] flex items-center gap-6">
                            <div className="size-14 bg-green-50 rounded-2xl flex items-center justify-center text-green-500">
                                <span className="material-symbols-outlined text-[32px]">task_alt</span>
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-widest font-black text-gray-400 mb-1">TOTAL QUIZZES</p>
                                <h3 className="text-3xl font-black text-[#111418]">42</h3>
                            </div>
                        </div>
                    </div>

                    {/* Recent Results List */}
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold text-[#111418]">Recent Results</h3>
                        <button className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors">
                            <span className="material-symbols-outlined text-lg">filter_list</span>
                            Filter
                        </button>
                    </div>

                    <div className="flex flex-col gap-4">
                        {recentResults.map(res => (
                            <div key={res.id} className="bg-white p-5 rounded-[24px] border border-[#E6E8EB] flex items-center justify-between hover:border-gray-300 transition-all">
                                <div className="flex items-center gap-4">
                                    <div className={`size-12 rounded-2xl ${res.iconBg} flex items-center justify-center`}>
                                        <span className="material-symbols-outlined text-[24px]">{res.icon}</span>
                                    </div>
                                    <div className="flex flex-col">
                                        <h4 className="text-base font-bold text-[#111418] mb-0.5">{res.title}</h4>
                                        <p className="text-xs font-medium text-gray-500">{res.date} • {res.subject}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <div className="text-right flex flex-col items-end">
                                        <span className="text-base font-black text-[#111418]">{res.score}</span>
                                        <span className={`text-[10px] font-black px-2 py-0.5 rounded ${res.statusColor}`}>{res.status}</span>
                                    </div>
                                    <button className="bg-white border border-[#E6E8EB] text-[#111418] px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50 transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="w-full text-center py-6 text-apple-blue text-sm font-bold hover:underline transition-all">
                        Load More Results
                    </button>
                </div>

                {/* Right Column: Insights & Trends */}
                <div className="w-full md:w-[360px] flex flex-col gap-8">
                    <div>
                        <h3 className="text-xl font-bold text-[#111418] mb-1">Progress Insights</h3>
                        <p className="text-xs text-gray-500 font-medium mb-6">Real-time learning analytics</p>

                        <div className="flex justify-between items-end mb-4">
                            <span className="text-sm font-bold text-[#111418]">Score Trend</span>
                            <span className="text-xs font-bold text-green-500">+12% this week</span>
                        </div>

                        {/* Chart Mockup (SVG) */}
                        <div className="bg-white p-4 rounded-[24px] border border-[#E6E8EB] mb-10">
                            <svg viewBox="0 0 100 40" className="w-full h-32 text-apple-blue overflow-visible">
                                <path
                                    d="M 0 35 Q 25 35 35 30 T 70 20 T 100 5 L 100 40 L 0 40 Z"
                                    className="fill-blue-50/50"
                                />
                                <path
                                    d="M 0 35 Q 25 35 35 30 T 70 20 T 100 5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                />
                                <circle cx="100" cy="5" r="3" fill="currentColor" />
                            </svg>
                            <div className="flex justify-between mt-2 px-1">
                                {['Mon', 'Wed', 'Fri', 'Sun'].map(day => (
                                    <span key={day} className="text-[10px] font-bold text-gray-400">{day}</span>
                                ))}
                            </div>
                        </div>

                        {/* Strengths */}
                        <div className="mb-10">
                            <h4 className="text-sm font-bold text-[#111418] mb-5 uppercase tracking-wider">Strengths</h4>
                            <div className="flex flex-col gap-6">
                                {strengths.map(s => (
                                    <div key={s.subject} className="flex flex-col gap-2">
                                        <div className="flex justify-between items-center text-xs font-bold">
                                            <span className="text-gray-500">{s.subject}</span>
                                            <span className="text-gray-400">{s.value}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                                            <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.value}%` }}></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Study Tip Card */}
                        <div className="bg-[#EBF3FF] p-6 rounded-[24px] mb-10 border border-blue-100/50 relative overflow-hidden">
                            <div className="flex items-center gap-3 mb-4">
                                <span className="material-symbols-outlined text-apple-blue font-bold">lightbulb</span>
                                <span className="text-[10px] font-black uppercase tracking-widest text-apple-blue">Study Tip</span>
                            </div>
                            <p className="text-xs font-bold text-[#111418] leading-relaxed">
                                You're excelling in History! Try focusing on <span className="text-apple-blue underline">Science</span> vocabulary for 15 minutes today to boost your score trend.
                            </p>
                        </div>

                        {/* Top Achievements */}
                        <div>
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-4">Top Achievements</h4>
                            <div className="flex gap-3">
                                <div className="size-10 rounded-full bg-yellow-400 flex items-center justify-center text-white ring-4 ring-yellow-50">
                                    <span className="material-symbols-outlined text-[20px]">emoji_events</span>
                                </div>
                                <div className="size-10 rounded-full bg-blue-400 flex items-center justify-center text-white ring-4 ring-blue-50">
                                    <span className="material-symbols-outlined text-[20px]">school</span>
                                </div>
                                <div className="size-10 rounded-full bg-red-400 flex items-center justify-center text-white ring-4 ring-red-50 text-[20px]">
                                    <span className="material-symbols-outlined text-[20px]">bolt</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    )
}
