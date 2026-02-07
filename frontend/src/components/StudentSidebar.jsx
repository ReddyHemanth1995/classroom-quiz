import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function StudentSidebar() {
    const { logout } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuRef = useRef(null)

    const navItems = [
        { icon: 'dashboard', label: 'Dashboard', path: '/student-dashboard' },
        { icon: 'menu_book', label: 'Practice', path: '/practice-hub' },
        { icon: 'bar_chart', label: 'Results', path: '/student-results' },
    ]

    const isActive = (path) => location.pathname === path

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsMenuOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuRef]);

    const handleMenuAction = (path) => {
        setIsMenuOpen(false)
        if (path) navigate(path)
    }

    return (
        <aside className="fixed top-0 left-0 bottom-0 w-64 bg-white border-r border-[#E6E8EB] flex flex-col z-50 hidden md:flex font-sans">
            <div className="p-6 flex items-center gap-3 mb-2">
                <div className="bg-[#111418] rounded-full size-10 flex items-center justify-center text-white shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">school</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-[#111418] text-base font-bold leading-tight">Qz Maker</h1>
                    <p className="text-gray-500 text-xs font-medium">Student Portal</p>
                </div>
            </div>

            <nav className="flex-1 px-3 flex flex-col gap-1">
                {navItems.map((item, idx) => (
                    <button
                        key={idx}
                        onClick={() => navigate(item.path)}
                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200
                      ${isActive(item.path) ? 'bg-blue-50 text-apple-blue' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                    `}
                    >
                        <span className={`material-symbols-outlined text-[22px] ${isActive(item.path) ? 'icon-fill' : ''}`}>{item.icon}</span>
                        {item.label}
                    </button>
                ))}

                <button
                    onClick={() => navigate('/student-profile')}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200
                      ${isActive('/student-profile') ? 'bg-blue-50 text-apple-blue' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                    `}
                >
                    <span className={`material-symbols-outlined text-[22px] ${isActive('/student-profile') ? 'icon-fill' : ''}`}>settings</span>
                    Settings
                </button>
            </nav>

            <div className="p-4 border-t border-gray-100 mt-auto relative" ref={menuRef}>
                {/* User Menu Popup */}
                {isMenuOpen && (
                    <div className="absolute bottom-16 left-4 right-4 bg-white rounded-2xl border border-[#E6E8EB] shadow-xl py-2 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                        <button
                            onClick={() => handleMenuAction('/student-profile')}
                            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-[#111418] hover:bg-gray-50 transition-colors"
                        >
                            <span className="material-symbols-outlined text-[20px] text-gray-400">account_circle</span>
                            View Profile
                        </button>
                        <button
                            onClick={() => handleMenuAction('/student-profile')}
                            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-[#111418] hover:bg-gray-50 transition-colors"
                        >
                            <span className="material-symbols-outlined text-[20px] text-gray-400">settings</span>
                            Account Settings
                        </button>
                        <div className="h-px bg-gray-100 my-1 mx-2"></div>
                        <button
                            onClick={() => { logout(); navigate('/login'); }}
                            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors"
                        >
                            <span className="material-symbols-outlined text-[20px]">logout</span>
                            Log out
                        </button>
                    </div>
                )}

                <div
                    className={`flex items-center gap-3 px-2 py-2 cursor-pointer rounded-lg transition-all duration-200 ${isMenuOpen ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <div className="size-9 rounded-full bg-orange-100 overflow-hidden border border-gray-200">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=AlexMorgan" alt="AM" className="w-full h-full" />
                    </div>
                    <div className="flex flex-col flex-1">
                        <p className="text-[#111418] text-sm font-bold leading-none mb-1">Alex Morgan</p>
                        <p className="text-gray-500 text-xs font-medium leading-none">Grade 11</p>
                    </div>
                    <span className={`material-symbols-outlined text-gray-400 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`}>expand_less</span>
                </div>
            </div>
        </aside>
    )
}
