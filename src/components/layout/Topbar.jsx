import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

const CRUMB = {
  '/': { en: 'Dashboard', km: 'ផ្ទាំងគ្រប់គ្រង' },
  '/forum/ask': { en: 'Ask a Question', km: 'សួរសំណួរ' },
  '/forum': { en: 'Forum', km: 'វេទិកា' },
  '/report': { en: 'Report Item', km: 'រាយការណ៍វត្ថុ' },
  '/browse': { en: 'Browse Items', km: 'រុករករបស់' },
  '/matches': { en: 'Smart Matches', km: 'ការផ្គូផ្គងឆ្លាតវៃ' },
  '/notifications': { en: 'Notifications', km: 'ការជូនដំណឹង' },
  '/moderation/handover': { en: 'Handover Management', km: 'ការគ្រប់គ្រងការប្រគល់ជូន' },
  '/moderation': { en: 'Moderation', km: 'ការត្រួតពិនិត្យ' },
  '/admin': { en: 'Reports & Analytics', km: 'របាយការណ៍ និងវិភាគ' },
  '/profile': { en: 'Profile', km: 'ប្រវត្តិរូប' },
}

export default function Topbar({ onOpenSidebar, onOpenNotifications }) {
  const { tr, role, setRole, toast } = useApp()
  const navigate = useNavigate()
  const location = useLocation()

  const crumbKey = Object.keys(CRUMB).find((k) => location.pathname === k || (k !== '/' && location.pathname.startsWith(k)))
  const crumb = CRUMB[crumbKey]
    || (location.pathname.startsWith('/item') ? { en: 'Item Detail', km: 'ព័ត៌មានលម្អិត' } : null)
    || (location.pathname.startsWith('/forum/question') ? { en: 'Question', km: 'សំណួរ' } : null)
    || CRUMB['/']

  function handleRoleChange(next) {
    setRole(next)
    toast('info', `Switched to ${next} view`)
    const restrictedToStaff = location.pathname.startsWith('/moderation')
    const restrictedToAdmin = location.pathname.startsWith('/admin')
    if (restrictedToAdmin && next !== 'admin') navigate('/')
    if (restrictedToStaff && !(next === 'moderator' || next === 'admin')) navigate('/')
  }

  function handleSearchKey(e) {
    if (e.key === 'Enter') {
      navigate(`/browse?q=${encodeURIComponent(e.currentTarget.value)}`)
    }
  }

  return (
    <div className="topbar">
      <button className="menu-toggle" onClick={onOpenSidebar} aria-label="Open menu">
        <Icon name="menu" size={22} />
      </button>
      <div className="crumbs"><span>AskKh</span> <span>/</span> <b>{tr(crumb.en, crumb.km)}</b></div>

      <div className="topbar-search field" style={{ display: 'flex' }}>
        <Icon name="search" size={16} />
        <input
          placeholder={tr('Search lost or found items...', 'ស្វែងរកវត្ថុបាត់ ឬបានរកឃើញ...')}
          onKeyDown={handleSearchKey}
        />
      </div>

      <div className="role-pill">
        <Icon name="profile" size={13} />
        <select value={role} onChange={(e) => handleRoleChange(e.target.value)}>
          <option value="public">Public User</option>
          <option value="member">ISTAD Member</option>
          <option value="moderator">Moderator</option>
          <option value="admin">Administrator</option>
        </select>
      </div>

      <button className="icon-btn" onClick={onOpenNotifications} title="Notifications">
        <Icon name="bell" size={18} />
        <span className="badge-ping">3</span>
      </button>

      <div className="avatar" style={{ cursor: 'pointer' }} onClick={() => navigate('/profile')}>D</div>
    </div>
  )
}
