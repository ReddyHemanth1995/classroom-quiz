import React, { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle2, XCircle, Info, Bell } from 'lucide-react'

const ToastContext = createContext(null)

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = 'info', duration = 3000) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2, 7)
    const toast = { id, message, type }
    setToasts((t) => [toast, ...t])

    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, duration)
  }, [])

  const removeToast = (id) => {
    setToasts((t) => t.filter((x) => x.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      <div className='fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-3 pointer-events-none'>
        {toasts.map((t) => (
          <div key={t.id} className={pointer-events-auto max-w-xl w-full px-4 py-3 rounded-xl shadow-apple flex items-center gap-3 transition-transform transform} role='status' aria-live='polite'>
            <div className='flex items-center'>
              {t.type === 'success' && <CheckCircle2 className='w-6 h-6 text-apple-green' />}
              {t.type === 'error' && <XCircle className='w-6 h-6 text-apple-red' />}
              {t.type === 'info' && <Info className='w-6 h-6 text-apple-blue' />}
              {!['success', 'error', 'info'].includes(t.type) && <Bell className='w-6 h-6 text-apple-blue' />}
            </div>
            <div className='flex-1'>
              <div className='text-sm font-medium text-apple-black'>{t.message}</div>
            </div>
            <button onClick={() => removeToast(t.id)} className='text-apple-gray hover:text-apple-black ml-2' aria-label='Dismiss'>âœ•</button>
          </div>
        ))}
      </div>
      <style>{
        @keyframes toast-in {
          from { opacity: 0; transform: translateY(8px) scale(.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      }</style>
    </ToastContext.Provider>
  )
}

export const useToast = () => {
  const ctx = useContext(ToastContext)
  if (!ctx) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return ctx
}
export default ToastProvider
