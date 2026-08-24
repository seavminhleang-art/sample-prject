import React, { useState } from 'react'
import Icon from '../icons/Icon.jsx'
import { EmptyState } from '../common/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'

const NOTIF_ICON = {
  match: { bg: 'var(--blue-light)', color: 'var(--blue)', icon: 'search' },
  claim: { bg: 'var(--green-light)', color: 'var(--green)', icon: 'claim' },
  expire: { bg: 'var(--amber-light)', color: '#B45309', icon: 'clock' },
  flag: { bg: 'var(--red-light)', color: 'var(--red)', icon: 'flag' },
  answer: { bg: 'var(--blue-light)', color: 'var(--blue)', icon: 'forum' },
  accepted: { bg: 'var(--green-light)', color: 'var(--green)', icon: 'check' },
}

export default function Notifications() {
  const { tr, notifications, markAllRead, toast } = useApp()
  const [mode, setMode] = useState('all')

  const chips = [
    { id: 'all', en: 'All', km: 'ទាំងអស់' },
    { id: 'unread', en: 'Unread', km: 'មិនទាន់អាន' },
    { id: 'forum', en: 'Forum', km: 'វេទិកា' },
    { id: 'matches', en: 'Matches', km: 'ការផ្គូផ្គង' },
    { id: 'claims', en: 'Claims', km: 'ការទាមទារ' },
  ]

  let list = notifications
  if (mode === 'unread') list = notifications.filter((n) => n.unread)
  if (mode === 'forum') list = notifications.filter((n) => n.kind === 'answer' || n.kind === 'accepted')
  if (mode === 'matches') list = notifications.filter((n) => n.kind === 'match')
  if (mode === 'claims') list = notifications.filter((n) => n.kind === 'claim')

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Notifications', 'ការជូនដំណឹង')}</h1>
          <div className="sub">{tr('Email and in-app alerts about your reports and claims', 'ការជូនដំណឹងតាមអ៊ីមែល និងក្នុងកម្មវិធី')}</div>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => { markAllRead(); toast('success', tr('All marked as read', 'បានសម្គាល់ថាបានអានទាំងអស់')) }}>
          {tr('Mark all as read', 'សម្គាល់ថាបានអានទាំងអស់')}
        </button>
      </div>

      <div className="chips">
        {chips.map((c) => (
          <button key={c.id} className={`chip ${mode === c.id ? 'active' : ''}`} onClick={() => setMode(c.id)}>{tr(c.en, c.km)}</button>
        ))}
      </div>

      <div className="card">
        {list.length ? list.map((n) => {
          const ic = NOTIF_ICON[n.kind]
          return (
            <div className={`notif-item ${n.unread ? 'unread' : ''}`} key={n.id}>
              <div className="notif-ic" style={{ background: ic.bg }}><Icon name={ic.icon} size={17} /></div>
              <div className="notif-txt">
                <div className="t">{tr(n.title, n.titleKm)}</div>
                <div className="s">{tr(n.body, n.bodyKm)}</div>
              </div>
              <div className="notif-time">{n.time}</div>
            </div>
          )
        }) : <EmptyState title={tr('No notifications', 'មិនមានការជូនដំណឹងទេ')} subtitle=" " />}
      </div>
    </section>
  )
}
