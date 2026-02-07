import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function DashboardSidebar() {
    const { logout, user } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const isActive = (path) => location.pathname === path

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    const navItems = [
        { label: 'Dashboard', icon: 'grid_view', path: '/dashboard' },
        { label: 'My Library', icon: 'menu_book', path: '/library' },
        { label: 'Reports', icon: 'bar_chart', path: '/reports' },
        { label: 'Classes', icon: 'group', path: '/classes' },
        { label: 'Settings', icon: 'settings', path: '/settings' },
    ]

    return (
        <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-full shrink-0 hidden md:flex">
            <div className="p-6 flex flex-col h-full">

                {/* Profile Header (Ms. Johnson style) */}
                <div className="flex items-center gap-3 mb-12">
                    <div className="size-12 rounded-full overflow-hidden bg-orange-100 border-2 border-white shadow-sm ring-1 ring-gray-100">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=SarahJenkins" alt="SJ" className="w-full h-full" />
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-[#111418] text-base font-bold leading-tight">Sarah Jenkins</h2>
                        <p className="text-[#637588] text-xs font-medium">Science Dept.</p>
                    </div>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-1 flex-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            to={item.path}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive(item.path)
                                    ? 'bg-[#F0F2F4] text-[#111418] shadow-sm'
                                    : 'text-[#637588] hover:bg-gray-50 hover:text-[#111418]'
                                }`}
                        >
                            <span className={`material-symbols-outlined text-[22px] ${isActive(item.path) ? 'icon-fill' : ''}`}>
                                {item.icon}
                            </span>
                            <span className="text-sm font-bold">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Logout Button at Bottom */}
                <div className="mt-auto pt-6 border-t border-gray-50">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-[#637588] hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    >
                        <span className="material-symbols-outlined text-[20px]">logout</span>
                        Log Out
                    </button>
                </div>
            </div>
        </aside>
    )
}
