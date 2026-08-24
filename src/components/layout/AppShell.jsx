import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import BottomNav from './BottomNav.jsx'
import ToastStack from '../common/ToastStack.jsx'
import SlideOver from '../common/SlideOver.jsx'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

const NOTIF_ICON = {
  match: { bg: 'var(--blue-light)', color: 'var(--blue)', icon: 'search' },
  claim: { bg: 'var(--green-light)', color: 'var(--green)', icon: 'claim' },
  expire: { bg: 'var(--amber-light)', color: '#B45309', icon: 'clock' },
  flag: { bg: 'var(--red-light)', color: 'var(--red)', icon: 'flag' },
  answer: { bg: 'var(--blue-light)', color: 'var(--blue)', icon: 'forum' },
  accepted: { bg: 'var(--green-light)', color: 'var(--green)', icon: 'check' },
}

export default function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const { notifications, tr } = useApp()

  return (
    <div className="app">
      <Sidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="sidebar-scrim" onClick={() => setSidebarOpen(false)} />}

      <div className="main">
        <Topbar onOpenSidebar={() => setSidebarOpen(true)} onOpenNotifications={() => setNotifOpen(true)} />
        <div className="content">
          <Outlet />
        </div>
      </div>

      <BottomNav />
      <ToastStack />

      <SlideOver open={notifOpen} onClose={() => setNotifOpen(false)} title={tr('Notifications', 'ការជូនដំណឹង')}>
        {notifications.map((n) => {
          const ic = NOTIF_ICON[n.kind]
          return (
            <div className={`notif-item ${n.unread ? 'unread' : ''}`} key={n.id}>
              <div className="notif-ic" style={{ background: ic.bg }}>
                <Icon name={ic.icon} size={17} strokeWidth={2} />
              </div>
              <div className="notif-txt">
                <div className="t">{tr(n.title, n.titleKm)}</div>
                <div className="s">{tr(n.body, n.bodyKm)}</div>
              </div>
              <div className="notif-time">{n.time}</div>
            </div>
          )
        })}
      </SlideOver>
    </div>
  )
}
