import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { signOutUser } from '../../services/authService.js'

function NavItem({ to, icon, en, km, badge, onNavigate }) {
  const { tr } = useApp()
  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onNavigate}
      className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
    >
      <Icon name={icon} size={18} />
      <span>{tr(en, km)}</span>
      {badge ? <span className="dot">{badge}</span> : null}
    </NavLink>
  )
}

export default function Sidebar({ open, onNavigate }) {
  const { role, tr, toast } = useApp()
  const navigate = useNavigate()
  const roleLabel = {
    public: tr('Unverified Public User', 'អ្នកប្រើសាធារណៈមិនទាន់ផ្ទៀងផ្ទាត់'),
    member: tr('Verified ISTAD Member', 'សមាជិកបានផ្ទៀងផ្ទាត់ ISTAD'),
    moderator: tr('Moderator', 'អ្នកត្រួតពិនិត្យ'),
    admin: tr('Administrator', 'អ្នកគ្រប់គ្រង'),
  }[role]

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-mark">AK</div>
        <div className="brand-text">
          <div className="t1">AskKh <span style={{ opacity: .55, fontWeight: 500 }}>× IFoundIt</span></div>
          <div className="t2">{tr('Forum & Lost and Found', 'វេទិកា & វត្ថុបាត់រកឃើញ')}</div>
        </div>
      </div>

      <div className="side-scroll">
        <div className="side-group">
          <NavItem to="/" icon="dashboard" en="Dashboard" km="ផ្ទាំងគ្រប់គ្រង" onNavigate={onNavigate} />
        </div>

        <div className="side-group">
          <div className="side-label">{tr('AskKh · Forum', 'AskKh · វេទិកា')}</div>
          <NavItem to="/forum" icon="forum" en="Browse Questions" km="រុករកសំណួរ" onNavigate={onNavigate} />
          <NavItem to="/forum/ask" icon="askQuestion" en="Ask a Question" km="សួរសំណួរ" onNavigate={onNavigate} />
        </div>

        <div className="side-group">
          <div className="side-label">{tr('IFoundIt · Lost & Found', 'IFoundIt · វត្ថុបាត់ & រកឃើញ')}</div>
          <NavItem to="/report" icon="reportLost" en="Report Lost Item" km="រាយការណ៍វត្ថុបាត់" onNavigate={onNavigate} />
          <NavItem to="/report" icon="reportFound" en="Report Found Item" km="រាយការណ៍វត្ថុរកឃើញ" onNavigate={onNavigate} />
          <NavItem to="/browse" icon="browse" en="Browse Items" km="រុករករបស់" onNavigate={onNavigate} />
        </div>

        <div className="side-group">
          <NavItem to="/profile" icon="myreports" en="My Reports" km="របាយការណ៍របស់ខ្ញុំ" onNavigate={onNavigate} />
          <NavItem to="/profile" icon="myclaims" en="My Claims" km="ការទាមទាររបស់ខ្ញុំ" onNavigate={onNavigate} />
          <NavItem to="/notifications" icon="notif" en="Notifications" km="ការជូនដំណឹង" badge={3} onNavigate={onNavigate} />
          <NavItem to="/profile" icon="profile" en="Profile" km="ប្រវត្តិរូប" onNavigate={onNavigate} />
          <NavItem to="/" icon="help" en="Help Center" km="មជ្ឈមណ្ឌលជំនួយ" onNavigate={onNavigate} />
        </div>

        {(role === 'moderator' || role === 'admin') && (
          <div className="side-group">
            <div className="side-label">{tr('Staff', 'បុគ្គលិក')}</div>
            <NavItem to="/moderation" icon="moderation" en="Moderation" km="ការត្រួតពិនិត្យ" badge={12} onNavigate={onNavigate} />
            <NavItem to="/moderation" icon="claimsreview" en="Claims Review" km="ត្រួតពិនិត្យការទាមទារ" onNavigate={onNavigate} />
            <NavItem to="/moderation/handover" icon="handover" en="Handover Management" km="ការគ្រប់គ្រងការប្រគល់ជូន" onNavigate={onNavigate} />
          </div>
        )}

        {role === 'admin' && (
          <div className="side-group">
            <div className="side-label">{tr('Administration', 'រដ្ឋបាល')}</div>
            <NavItem to="/admin/users" icon="users" en="Users" km="អ្នកប្រើប្រាស់" onNavigate={onNavigate} />
            <NavItem to="/admin/categories" icon="categories" en="Categories" km="ប្រភេទ" onNavigate={onNavigate} />
            <NavItem to="/admin/locations" icon="locations" en="Locations" km="ទីតាំង" onNavigate={onNavigate} />
            <NavItem to="/admin" icon="analytics" en="Reports & Analytics" km="របាយការណ៍ និងវិភាគ" onNavigate={onNavigate} />
            <NavItem to="/admin/settings" icon="settings" en="System Settings" km="ការកំណត់ប្រព័ន្ធ" onNavigate={onNavigate} />
          </div>
        )}
      </div>

      <div className="sidebar-foot">
        <LangSwitch />
        <NavLink to="/profile" className="profile-mini" onClick={onNavigate}>
          <div className="avatar">D</div>
          <div>
            <div className="pname">Dara Chan</div>
            <div className="prole">{roleLabel}</div>
          </div>
        </NavLink>
        <button className="logout-btn" onClick={async () => { await signOutUser(); toast('info', tr('Signed out', 'បានចាកចេញ')); navigate('/login') }}>
          <Icon name="logout" size={16} />
          <span>{tr('Log out', 'ចាកចេញ')}</span>
        </button>
      </div>
    </aside>
  )
}

function LangSwitch() {
  const { lang, setLang } = useApp()
  return (
    <div className="lang-switch">
      <button className={lang === 'km' ? 'active' : ''} onClick={() => setLang('km')}>ខ្មែរ</button>
      <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>English</button>
    </div>
  )
}
