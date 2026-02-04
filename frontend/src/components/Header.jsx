import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { GraduationCap, LogOut } from 'lucide-react'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className='bg-white/80 backdrop-blur-md border-b border-apple-gray-5 sticky top-0 z-50'>
      <div className='container mx-auto px-4 h-16 flex items-center justify-between max-w-5xl'>
        <Link to='/' className='flex items-center gap-2'>
          <div className='w-8 h-8 bg-apple-blue rounded-lg flex items-center justify-center'>
            <GraduationCap className='w-5 h-5 text-white' />
          </div>
          <span className='font-semibold text-lg tracking-tight'>Classroom Quiz</span>
        </Link>

        {user && (
          <div className='flex items-center gap-4'>
            <span className='text-sm text-apple-gray capitalize'>{user.role}</span>
            <button onClick={handleLogout} className='p-2 hover:bg-apple-gray-6 rounded-lg transition-colors' title='Logout'>
              <LogOut className='w-5 h-5 text-apple-gray' />
            </button>
          </div>
        )}
      </div>
    </header>
  )
}
