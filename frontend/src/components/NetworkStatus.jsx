import React, { useState, useEffect } from 'react'
import { Wifi, WifiOff, Loader2 } from 'lucide-react'

export default function NetworkStatus({ wsState }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 3000)
    return () => clearTimeout(timer)
  }, [wsState])

  if (!visible) return null

  const config = {
    connected: { icon: Wifi, text: 'Connected', color: 'text-apple-green' },
    connecting: { icon: Loader2, text: 'Connecting...', color: 'text-apple-blue animate-spin' },
    disconnected: { icon: WifiOff, text: 'Offline', color: 'text-apple-red' },
  }

  const { icon: Icon, text, color } = config[wsState] || config.disconnected

  return (
    <div className='fixed bottom-4 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-apple flex items-center gap-2 z-50'>
      <Icon className={`w-4 h-4 ${color}`} />
      <span className='text-sm font-medium text-apple-black'>{text}</span>
    </div>
  )
}
