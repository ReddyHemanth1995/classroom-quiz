import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import StudentSidebar from '../components/StudentSidebar'

export default function StudentProfile() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()
    const { showToast } = useToast()

    const [activeTab, setActiveTab] = useState('Account')
    const [formData, setFormData] = useState({
        displayName: 'Alex Morgan',
        email: 'alex.morgan@test.com',
        bio: 'Passionate about science and history. Working hard to master Calculus III!',
        password: '',
        school: 'Riverdale High School',
        grade: 'Grade 11',
        quizAlerts: true,
        milestones: true,
        weeklyReport: false,
        theme: 'light'
    })

    const tabs = ['Account', 'Notifications', 'Appearance']

    const renderAccountContent = () => (
        <div className="space-y-12">
            {/* Profile Information */}
            <section>
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-[#111418]">Profile Information</h3>
                    <p className="text-sm text-gray-500">Update your photo and personal details.</p>
                </div>
                <div className="flex items-center gap-6 mb-8">
                    <div className="size-20 rounded-full bg-orange-100 overflow-hidden border-4 border-white shadow-sm ring-1 ring-gray-200">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=AlexMorgan" alt="Profile" className="w-full h-full" />
                    </div>
                    <button className="px-4 py-2 bg-white border border-[#E6E8EB] rounded-xl text-sm font-bold text-[#111418] hover:bg-gray-50 transition-all">
                        Change Photo
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Display Name</label>
                        <input
                            type="text"
                            value={formData.displayName}
                            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Email Address</label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                </div>
            </section>

            {/* Professional Bio */}
            <section>
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-[#111418]">Professional Bio</h3>
                    <p className="text-sm text-gray-500">Share a little bit about your learning goals.</p>
                </div>
                <textarea
                    rows={4}
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-2xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all resize-none"
                    placeholder="Write a short bio..."
                />
            </section>

            {/* Password & Security */}
            <section>
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-[#111418]">Password & Security</h3>
                    <p className="text-sm text-gray-500">Secure your account with a strong password.</p>
                </div>
                <div className="flex flex-col md:flex-row gap-4">
                    <input
                        type="password"
                        placeholder="New Password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="flex-1 px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                    />
                    <button className="px-6 py-3 bg-[#111418] text-white font-bold rounded-xl hover:bg-black transition-all shadow-lg shadow-gray-200">
                        Update Password
                    </button>
                </div>
            </section>

            {/* Classroom Integration */}
            <section>
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-[#111418]">Classroom Integration</h3>
                    <p className="text-sm text-gray-500">Connect with your school and classroom.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">School / Institution</label>
                        <input
                            type="text"
                            value={formData.school}
                            onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Grade Level</label>
                        <select
                            value={formData.grade}
                            onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-bold outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all appearance-none"
                        >
                            <option>Grade 9</option>
                            <option>Grade 10</option>
                            <option>Grade 11</option>
                            <option>Grade 12</option>
                            <option>University</option>
                        </select>
                    </div>
                </div>
            </section>
        </div>
    )

    const renderNotificationsContent = () => (
        <div className="space-y-8">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-[#111418]">Notification Preferences</h3>
                <p className="text-sm text-gray-500">Choose how you want to be notified about updates.</p>
            </div>
            <div className="space-y-6">
                {[
                    { key: 'quizAlerts', title: 'Quiz Alerts', desc: 'Get notified when a teacher starts a live quiz.' },
                    { key: 'milestones', title: 'Achievement Milestones', desc: 'Announcements for badges and level ups.' },
                    { key: 'weeklyReport', title: 'Email Weekly Report', desc: 'Summary of your learning progress every Monday.' }
                ].map(item => (
                    <div key={item.key} className="flex items-center justify-between p-4 bg-white border border-[#E6E8EB] rounded-2xl">
                        <div>
                            <h4 className="text-sm font-bold text-[#111418]">{item.title}</h4>
                            <p className="text-xs text-[#637588] mt-0.5">{item.desc}</p>
                        </div>
                        <div
                            className={`w-12 h-7 rounded-full relative cursor-pointer transition-colors duration-200 ${formData[item.key] ? 'bg-apple-blue' : 'bg-gray-300'}`}
                            onClick={() => setFormData({ ...formData, [item.key]: !formData[item.key] })}
                        >
                            <div className={`absolute top-1 size-5 bg-white rounded-full shadow-sm transition-all duration-200 ${formData[item.key] ? 'left-6' : 'left-1'}`}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )

    const renderAppearanceContent = () => (
        <div className="space-y-8">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-[#111418]">Appearance</h3>
                <p className="text-sm text-gray-500">Customize the look and feel of the platform.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { id: 'light', label: 'Light', icon: 'light_mode', bg: 'bg-white' },
                    { id: 'dark', label: 'Dark', icon: 'dark_mode', bg: 'bg-[#111418]' },
                    { id: 'system', label: 'System', icon: 'settings_brightness', bg: 'bg-gradient-to-br from-gray-200 to-gray-800' }
                ].map(theme => (
                    <div
                        key={theme.id}
                        className="cursor-pointer group flex flex-col"
                        onClick={() => setFormData({ ...formData, theme: theme.id })}
                    >
                        <div className={`h-40 ${theme.bg} rounded-3xl border-2 mb-3 flex items-center justify-center transition-all ${formData.theme === theme.id ? 'border-apple-blue ring-4 ring-blue-50' : 'border-[#E6E8EB] group-hover:border-gray-300'}`}>
                            <span className={`material-symbols-outlined text-[32px] ${theme.id === 'light' ? 'text-gray-400' : 'text-white'}`}>{theme.icon}</span>
                        </div>
                        <p className={`text-center text-sm font-bold ${formData.theme === theme.id ? 'text-[#111418]' : 'text-[#637588]'}`}>{theme.label}</p>
                    </div>
                ))}
            </div>
        </div>
    )

    return (
        <div className="flex min-h-screen bg-[#F7F9FB] font-sans text-[#111418]">
            <StudentSidebar />

            <main className="flex-1 md:ml-64 p-8 md:p-12">
                <div className="max-w-[1000px] mx-auto">

                    {/* Header */}
                    <div className="mb-10">
                        <h2 className="text-[32px] font-bold tracking-tight text-[#111418] mb-2">Settings</h2>
                        <p className="text-[#637588] text-base">Manage your account preferences and application settings.</p>
                    </div>

                    {/* Tab Navigation */}
                    <div className="flex gap-8 border-b border-[#E6E8EB] mb-12">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-4 text-sm font-bold transition-all relative ${activeTab === tab ? 'text-[#111418]' : 'text-gray-400 hover:text-gray-600'}`}
                            >
                                {tab}
                                {activeTab === tab && (
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#111418] rounded-full"></div>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                        {activeTab === 'Account' && renderAccountContent()}
                        {activeTab === 'Notifications' && renderNotificationsContent()}
                        {activeTab === 'Appearance' && renderAppearanceContent()}
                    </div>

                </div>
            </main>
        </div>
    )
}
