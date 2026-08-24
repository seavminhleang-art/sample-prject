import React, { createContext, useContext, useState, useCallback } from 'react'
import { INITIAL_NOTIFS } from '../data/mockData.js'

const AppContext = createContext(null)

let toastId = 0

export function AppProvider({ children }) {
  const [lang, setLang] = useState('km') // 'km' | 'en'  -- default Khmer per spec
  const [role, setRole] = useState('member') // public | member | moderator | admin
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toasts, setToasts] = useState([])
  const [notifications, setNotifications] = useState(INITIAL_NOTIFS)
  const [dailyPostsUsed, setDailyPostsUsed] = useState(3) // demo: 3 of 5 already used today
  const maxDailyPosts = 5

  const toast = useCallback((kind, msg) => {
    const id = ++toastId
    setToasts((t) => [...t, { id, kind, msg }])
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 3200)
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((list) => list.map((n) => ({ ...n, unread: false })))
  }, [])

  // Convenience translator: tr('English text', 'អត្ថបទខ្មែរ')
  const tr = useCallback((en, km) => (lang === 'km' ? km : en), [lang])

  const value = {
    lang, setLang,
    role, setRole,
    sidebarOpen, setSidebarOpen,
    toasts, toast,
    notifications, setNotifications, markAllRead,
    dailyPostsUsed, maxDailyPosts, useDailyPost: () => setDailyPostsUsed((n) => Math.min(n + 1, maxDailyPosts)),
    tr,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
