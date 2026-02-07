import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import DashboardSidebar from '../components/DashboardSidebar'

export default function InstructorReport() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const [searchQuery, setSearchQuery] = useState('')

    const topPerformers = [
        { id: 1, name: 'Alex M.', pts: '2,450 pts', rank: 1, initials: 'AM', color: 'bg-blue-100 text-blue-600', podiumColor: 'bg-[#FEF9C3]', ringColor: 'ring-[#FDE047]' },
        { id: 2, name: 'Sarah J.', pts: '2,300 pts', rank: 2, initials: 'SJ', color: 'bg-purple-100 text-purple-600', podiumColor: 'bg-[#F3F4F6]', ringColor: 'ring-[#D1D5DB]' },
        { id: 3, name: 'Mike T.', pts: '2,100 pts', rank: 3, initials: 'MT', color: 'bg-green-100 text-green-600', podiumColor: 'bg-[#FFEDD5]', ringColor: 'ring-[#FDBA74]' }
    ]

    const leaderboard = [
        { id: 1, name: 'Alex M.', performance: 98, score: '2,450', avgTime: '12s', rank: 1, initials: 'AM', color: 'bg-blue-50 text-blue-600' },
        { id: 2, name: 'Sarah J.', performance: 94, score: '2,300', avgTime: '15s', rank: 2, initials: 'SJ', color: 'bg-purple-50 text-purple-600' },
        { id: 3, name: 'Mike T.', performance: 90, score: '2,100', avgTime: '14s', rank: 3, initials: 'MT', color: 'bg-green-50 text-green-600' },
        { id: 4, name: 'Emily R.', performance: 85, score: '1,950', avgTime: '18s', rank: 4, initials: 'ER', color: 'bg-pink-50 text-pink-600' },
        { id: 5, name: 'James L.', performance: 82, score: '1,800', avgTime: '20s', rank: 5, initials: 'JL', color: 'bg-orange-50 text-orange-600' }
    ]

    return (
        <div className="flex min-h-screen bg-[#F7F9FB] font-sans text-[#111418]">
            <DashboardSidebar />

            <main className="flex-1 md:ml-72 p-8 md:p-12 overflow-x-hidden">
                <div className="max-w-[1200px] mx-auto">

                    {/* Header Section */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md">Completed</span>
                                <span className="text-[#637588] text-sm font-bold">Oct 24, 2023 • 2:30 PM</span>
                            </div>
                            <h1 className="text-4xl font-black tracking-tight text-[#111418]">Quiz Results: Biology 101</h1>
                            <div className="flex items-center gap-4 text-[#637588] text-base font-medium">
                                <span>24 Participants</span>
                                <span className="size-1 bg-[#D5D7DA] rounded-full"></span>
                                <span>Class Avg: 86%</span>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#D5D7DA] rounded-xl text-sm font-bold hover:bg-gray-50 transition-all shadow-sm">
                                <span className="material-symbols-outlined text-[20px]">share</span>
                                Share Results
                            </button>
                            <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-[#D5D7DA] rounded-xl text-sm font-bold hover:bg-gray-50 transition-all shadow-sm">
                                <span className="material-symbols-outlined text-[20px]">refresh</span>
                                Re-run Quiz
                            </button>
                            <button className="flex items-center gap-2 px-6 py-3 bg-[#1B72E8] text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-100 hover:bg-[#1557B0] transition-all">
                                <span className="material-symbols-outlined text-[20px]">analytics</span>
                                View Detailed Analytics
                            </button>
                        </div>
                    </div>

                    {/* Podium Visualization */}
                    <div className="bg-white border border-[#E6E8EB] rounded-[32px] p-8 md:p-12 mb-12 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-5">
                            <span className="material-symbols-outlined text-[160px]">celebration</span>
                        </div>

                        <div className="flex flex-col items-center">
                            <h2 className="text-xl font-black text-[#111418] mb-12">Top Performers</h2>

                            <div className="flex items-end justify-center gap-1 md:gap-4 w-full max-w-4xl">
                                {/* 2nd Place */}
                                <div className="flex-1 flex flex-col items-center">
                                    <div className="relative mb-4">
                                        <div className="size-20 md:size-24 rounded-full border-4 border-white shadow-lg bg-purple-50 flex items-center justify-center overflow-hidden ring-4 ring-[#D1D5DB]">
                                            <span className="text-3xl font-black text-purple-600">SJ</span>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#111418] text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg">2nd</div>
                                    </div>
                                    <p className="font-black text-[#111418] mb-1">Sarah J.</p>
                                    <p className="text-xs font-bold text-blue-600 mb-6">2,300 pts</p>
                                    <div className="w-full bg-[#F3F4F6] rounded-t-3xl h-40 md:h-48 flex items-center justify-center border-x border-t border-gray-100">
                                        <span className="text-6xl font-black text-white/40">2</span>
                                    </div>
                                </div>

                                {/* 1st Place */}
                                <div className="flex-1 flex flex-col items-center z-10 scale-110 md:scale-125 origin-bottom">
                                    <div className="relative mb-4">
                                        <div className="size-20 md:size-24 rounded-full border-4 border-white shadow-2xl bg-blue-50 flex items-center justify-center overflow-hidden ring-4 ring-[#FDE047]">
                                            <span className="text-3xl font-black text-blue-600">AM</span>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#F59E0B] text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg">1st</div>
                                    </div>
                                    <p className="font-black text-[#111418] mb-1">Alex M.</p>
                                    <p className="text-xs font-bold text-blue-600 mb-6">2,450 pts</p>
                                    <div className="w-full bg-[#FEF9C3] rounded-t-3xl h-56 md:h-64 flex items-center justify-center border-x border-t border-[#FEF08A]">
                                        <span className="text-6xl font-black text-white/60">1</span>
                                    </div>
                                </div>

                                {/* 3rd Place */}
                                <div className="flex-1 flex flex-col items-center">
                                    <div className="relative mb-4">
                                        <div className="size-20 md:size-24 rounded-full border-4 border-white shadow-lg bg-green-50 flex items-center justify-center overflow-hidden ring-4 ring-[#FDBA74]">
                                            <span className="text-3xl font-black text-green-600">MT</span>
                                        </div>
                                        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#111418] text-white text-[10px] font-black px-3 py-1 rounded-full shadow-lg">3rd</div>
                                    </div>
                                    <p className="font-black text-[#111418] mb-1">Mike T.</p>
                                    <p className="text-xs font-bold text-blue-600 mb-6">2,100 pts</p>
                                    <div className="w-full bg-[#FFEDD5] rounded-t-3xl h-32 md:h-40 flex items-center justify-center border-x border-t border-[#FFD8A8]">
                                        <span className="text-6xl font-black text-white/40">3</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Leaderboard Section */}
                    <div className="space-y-6">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                            <h3 className="text-2xl font-black text-[#111418]">
                                Full Leaderboard <span className="text-[#637588] text-sm font-medium ml-2">24 Students</span>
                            </h3>
                            <div className="relative w-full md:w-80">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
                                <input
                                    type="text"
                                    placeholder="Search student..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 bg-white border border-[#E6E8EB] rounded-2xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        <div className="bg-white border border-[#E6E8EB] rounded-[32px] overflow-hidden shadow-sm">
                            <table className="w-full border-collapse">
                                <thead>
                                    <tr className="border-b border-gray-100">
                                        <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-[#637588]">Rank</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-[#637588]">Student Name</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-[#637588]">Performance</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-[#637588]">Total Score</th>
                                        <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-widest text-[#637588]">Avg. Time / Q</th>
                                        <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-widest text-[#637588]">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {leaderboard.map((student) => (
                                        <tr key={student.id} className="hover:bg-gray-50/50 transition-colors group">
                                            <td className="px-8 py-6">
                                                <div className="size-8 rounded-full bg-[#f8f9fb] border border-gray-100 flex items-center justify-center">
                                                    <span className="text-sm font-black text-[#111418]">{student.rank}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className={`size-10 rounded-full flex items-center justify-center font-black text-xs ${student.color}`}>
                                                        {student.initials}
                                                    </div>
                                                    <span className="text-sm font-bold text-[#111418]">{student.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden max-w-[120px]">
                                                        <div
                                                            className="h-full bg-[#10B981] rounded-full"
                                                            style={{ width: `${student.performance}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-xs font-black text-green-600">{student.performance}%</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 text-sm font-black text-[#111418]">
                                                {student.score}
                                            </td>
                                            <td className="px-8 py-6 text-sm font-bold text-[#637588]">
                                                {student.avgTime}
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="text-[#637588] hover:text-blue-600 transition-colors">
                                                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )
}
