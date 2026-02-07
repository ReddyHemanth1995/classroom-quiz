import React, { useState } from 'react'
import StudentSidebar from '../components/StudentSidebar'

export default function PracticeHub() {
    const [searchQuery, setSearchQuery] = useState('')

    const suggestedTags = [
        "Quantum Mechanics",
        "Organic Chemistry",
        "Calculus III"
    ]

    const subjects = [
        { icon: 'dna', label: 'Biology', color: 'text-gray-800' },
        { icon: 'architecture', label: 'Geometry', color: 'text-gray-800' },
        { icon: 'account_balance', label: 'Physics', color: 'text-gray-800', symbol: 'ATM' }, // Using symbol as per mockup
        { icon: 'science', label: 'Chemistry', color: 'text-gray-800' },
        { icon: 'functions', label: 'Algebra', color: 'text-gray-800' },
        { icon: 'public', label: 'History', color: 'text-gray-800' },
        { icon: 'menu_book', label: 'Literature', color: 'text-gray-800' },
        { icon: 'psychology', label: 'Philosophy', color: 'text-gray-800' },
    ]

    return (
        <div className="flex min-h-screen bg-[#F7F9FB] font-sans text-[#111418]">
            <StudentSidebar />

            <main className="flex-1 md:ml-64 p-8 md:p-12">
                <div className="max-w-[1200px] mx-auto">

                    {/* Header */}
                    <div className="mb-10">
                        <h2 className="text-[32px] font-bold tracking-tight text-[#111418] mb-2">Practice Hub</h2>
                        <p className="text-[#637588] text-base">What would you like to master today?</p>
                    </div>

                    {/* AI Search Bar */}
                    <div className="relative mb-4">
                        <div className="flex items-center bg-white border border-[#E6E8EB] rounded-[24px] p-2 shadow-sm focus-within:ring-4 focus-within:ring-purple-50 transition-all">
                            <span className="material-symbols-outlined text-purple-600 ml-4 mr-3">auto_awesome</span>
                            <input
                                type="text"
                                placeholder="Search any topic for AI-generated practice questions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="flex-1 outline-none text-[#111418] text-sm md:text-base font-medium placeholder:text-gray-400 py-2"
                            />
                            <button className="bg-[#9D4EDD] hover:bg-[#7B2CBF] text-white font-bold px-8 py-2 md:py-3 rounded-[20px] transition-colors ml-2">
                                Generate
                            </button>
                        </div>
                    </div>

                    {/* Suggested Tags */}
                    <div className="flex items-center gap-3 mb-12">
                        <span className="text-[10px] uppercase tracking-widest font-black text-gray-500">Suggested:</span>
                        <div className="flex gap-2">
                            {suggestedTags.map(tag => (
                                <button key={tag} className="px-4 py-1.5 bg-white border border-[#E6E8EB] rounded-full text-xs font-bold text-[#111418] hover:bg-gray-50 transition-colors">
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Practice by Subject */}
                    <div className="mb-12">
                        <h3 className="text-xl font-bold text-[#111418] mb-6">Quick Practice by Subject</h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                            {subjects.map((sub, i) => (
                                <div key={i} className="bg-white p-8 rounded-[24px] border border-[#E6E8EB] hover:border-gray-300 transition-all cursor-pointer group flex flex-col items-center justify-center gap-4 text-center">
                                    <div className="size-12 flex items-center justify-center">
                                        {sub.symbol ? (
                                            <span className="text-xl font-black text-gray-800 tracking-tighter">{sub.symbol}</span>
                                        ) : (
                                            <span className="material-symbols-outlined text-[40px] text-gray-800">{sub.icon}</span>
                                        )}
                                    </div>
                                    <span className="text-sm font-bold text-[#111418] group-hover:text-apple-blue transition-colors">{sub.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Keep it up Card */}
                    <div className="bg-[#EBF3FF] rounded-[32px] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-6">
                            <div className="size-14 bg-apple-blue rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-200">
                                <span className="material-symbols-outlined text-[28px]">trending_up</span>
                            </div>
                            <div className="flex flex-col">
                                <h4 className="text-lg font-extrabold text-[#111418]">Keep it up, Alex!</h4>
                                <p className="text-gray-600 text-sm font-medium">You've completed 5 topics this week.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 bg-white/50 p-2 rounded-full">
                            <div className="size-8 rounded-full bg-yellow-400 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white">
                                <span className="material-symbols-outlined text-[16px]">emoji_events</span>
                            </div>
                            <div className="size-8 rounded-full bg-blue-400 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white">
                                <span className="material-symbols-outlined text-[16px]">wb_sunny</span>
                            </div>
                            <div className="size-8 rounded-full bg-purple-500 flex items-center justify-center text-white text-xs font-bold ring-2 ring-white">
                                <span className="material-symbols-outlined text-[16px]">bolt</span>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )
}
