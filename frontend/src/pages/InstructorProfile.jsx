import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/Toast'
import DashboardSidebar from '../components/DashboardSidebar'

export default function InstructorProfile() {
    const { user } = useAuth()
    const navigate = useNavigate()
    const { showToast } = useToast()

    const [activeTab, setActiveTab] = useState('Account')
    const [formData, setFormData] = useState({
        fullName: 'Sarah Jenkins',
        email: 's.jenkins@academy.edu',
        bio: 'Experienced educator specializing in STEM subjects. Committed to creating engaging MCQ assessments that challenge students and provide actionable insights for growth.',
        password: '',
        phone: '+1 (555) 123-4567',
        department: 'Science',
        degree: 'M.Sc. in Biology',
        university: 'Stanford University',
        academicFocus: ['Organic Chemistry', 'Cell Biology', 'Advanced Physics'],
        sessionAlerts: true,
        gradingAlerts: true,
        weeklyReport: true,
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
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=SarahJenkins" alt="SJ" className="w-full h-full" />
                    </div>
                    <button className="px-4 py-2 bg-white border border-[#E6E8EB] rounded-xl text-sm font-bold text-[#111418] hover:bg-gray-50 transition-all">
                        Change Photo
                    </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Full Name</label>
                        <input
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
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
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Phone Number</label>
                        <input
                            type="text"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Department</label>
                        <input
                            type="text"
                            value={formData.department}
                            onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                </div>
            </section>

            {/* Professional Bio */}
            <section>
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-[#111418]">Professional Bio</h3>
                    <p className="text-sm text-gray-500">Share a little bit about your teaching philosophy.</p>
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
                    <p className="text-sm text-gray-500">Secure your instructor portal with a strong password.</p>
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

            {/* Education Details */}
            <section>
                <div className="mb-6">
                    <h3 className="text-lg font-bold text-[#111418]">Education Details</h3>
                    <p className="text-sm text-gray-500">Information about your academic background.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">Degree / Qualification</label>
                        <input
                            type="text"
                            value={formData.degree}
                            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-[#111418]">University / Institution</label>
                        <input
                            type="text"
                            value={formData.university}
                            onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                            className="w-full px-4 py-3 bg-white border border-[#E6E8EB] rounded-xl text-sm font-medium outline-none focus:border-apple-blue focus:ring-4 focus:ring-blue-50 transition-all"
                        />
                    </div>
                </div>
            </section>

            {/* Academic Focus */}
            <section>
                <div className="mb-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg font-bold text-[#111418]">Academic Focus</h3>
                        <p className="text-sm text-gray-500">Topics and subjects you specialize in.</p>
                    </div>
                    <button className="size-8 rounded-full bg-apple-blue flex items-center justify-center text-white shadow-md hover:bg-blue-600 transition-colors">
                        <span className="material-symbols-outlined text-[18px]">add</span>
                    </button>
                </div>
                <div className="flex flex-wrap gap-3">
                    {formData.academicFocus.map((focus, idx) => (
                        <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-100 rounded-full text-xs font-bold text-apple-blue">
                            {focus}
                            <span className="material-symbols-outlined text-[14px] cursor-pointer hover:text-blue-900">close</span>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )

    const renderNotificationsContent = () => (
        <div className="space-y-8">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-[#111418]">Notification Preferences</h3>
                <p className="text-sm text-gray-500">Manage how you receive updates about your classes and sessions.</p>
            </div>
            <div className="space-y-6">
                {[
                    { key: 'sessionAlerts', title: 'Live Session Alerts', desc: 'Get notified when participants join your live sessions.' },
                    { key: 'gradingAlerts', title: 'Grading Notifications', desc: 'Alerts when students complete their attempts.' },
                    { key: 'weeklyReport', title: 'Weekly Analytics Report', desc: 'Detailed summary of student performance every Monday.' }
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
                <p className="text-sm text-gray-500">Customize your teacher portal experience.</p>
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
            <DashboardSidebar />

            <main className="flex-1 md:ml-64 p-8 md:p-12">
                <div className="max-w-[1000px] mx-auto">

                    {/* Header */}
                    <div className="mb-10">
                        <h2 className="text-[32px] font-bold tracking-tight text-[#111418] mb-2">Teacher Settings</h2>
                        <p className="text-[#637588] text-base">Manage your professional identity and workspace.</p>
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
