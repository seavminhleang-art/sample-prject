import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import ItemCard from '../common/ItemCard.jsx'
import FakeMap from '../common/FakeMap.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { ITEMS, QUESTIONS } from '../../data/mockData.js'
import QuestionItem from '../forum/QuestionItem.jsx'

const RADIUS = 36
const CIRC = 2 * Math.PI * RADIUS

export default function Dashboard() {
  const { tr, notifications } = useApp()
  const navigate = useNavigate()
  const [gaugeOffset, setGaugeOffset] = useState(CIRC)

  useEffect(() => {
    const t = setTimeout(() => setGaugeOffset(CIRC - CIRC * 0.94), 200)
    return () => clearTimeout(t)
  }, [])

  const stats = [
    { label: tr('Lost Reports', 'របាយការណ៍បាត់'), value: 3, icon: 'alertCircle', bg: 'var(--red-light)', color: 'var(--red)', trend: tr('1 new this week', 'ថ្មី ១ សប្តាហ៍នេះ') },
    { label: tr('Possible Matches', 'ការផ្គូផ្គងដែលអាចមាន'), value: 7, icon: 'search', bg: 'var(--blue-light)', color: 'var(--blue)', trend: tr('3 need review', '៣ ត្រូវពិនិត្យ') },
    { label: tr('Pending Claims', 'ការទាមទារកំពុងរង់ចាំ'), value: 2, icon: 'clock', bg: 'var(--amber-light)', color: '#B45309', trend: tr('Awaiting review', 'រង់ចាំការត្រួតពិនិត្យ'), neutral: true },
    { label: tr('Items Returned', 'វត្ថុបានប្រគល់ជូនវិញ'), value: 12, icon: 'checkCircle', bg: 'var(--green-light)', color: 'var(--green)', trend: tr('Great job!', 'ល្អណាស់!') },
  ]

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Hi, Dara', 'សួស្តី, Dara')} 👋</h1>
          <div className="sub">{tr('Welcome back to ISTAD Lost & Found', 'រកឃើញរបស់បាត់ ឬជួយអ្នកដទៃរករបស់ពួកគេ')}</div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className="btn btn-outline" onClick={() => navigate('/forum/ask')}>
            <Icon name="askQuestion" size={16} />
            <span>{tr('Ask a Question', 'សួរសំណួរ')}</span>
          </button>
          <button className="btn btn-outline" onClick={() => navigate('/report?type=found')}>
            <Icon name="reportFound" size={16} />
            <span>{tr('Report Found Item', 'រាយការណ៍វត្ថុបានរកឃើញ')}</span>
          </button>
          <button className="btn btn-primary" onClick={() => navigate('/report?type=lost')}>
            <Icon name="reportLost" size={16} />
            <span>{tr('Report Lost Item', 'រាយការណ៍វត្ថុបានបាត់')}</span>
          </button>
        </div>
      </div>

      <div className="match-hero">
        <div className="match-hero-top">
          <span className="pulse-dot" />
          <span className="match-hero-label">{tr('Possible match found!', 'រកឃើញការផ្គូផ្គងដែលអាចទៅរួច!')}</span>
        </div>
        <div className="match-body">
          <div className="match-compare">
            <div className="match-item">
              <div className="lbl">{tr('LOST ITEM', 'វត្ថុបាត់')}</div>
              <div className="name">Black Lenovo Laptop</div>
            </div>
            <Icon name="arrowRight" size={22} className="match-arrow" />
            <div className="match-item">
              <div className="lbl">{tr('POSSIBLE FOUND ITEM', 'វត្ថុដែលអាចត្រូវគ្នា')}</div>
              <div className="name">Black Lenovo ThinkPad</div>
            </div>
          </div>
          <div className="match-gauge">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r={RADIUS} stroke="rgba(255,255,255,.18)" strokeWidth="8" fill="none" />
              <circle
                cx="42" cy="42" r={RADIUS} stroke="#4ADE80" strokeWidth="8" fill="none" strokeLinecap="round"
                transform="rotate(-90 42 42)" strokeDasharray={CIRC} strokeDashoffset={gaugeOffset}
                style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.4,0,.2,1)' }}
              />
              <text x="42" y="38" textAnchor="middle" fontSize="18" fontWeight="800" fill="#fff">94%</text>
              <text x="42" y="53" textAnchor="middle" fontSize="8" fill="#93C5FD">{tr('MATCH', 'ត្រូវគ្នា')}</text>
            </svg>
          </div>
        </div>
        <div className="match-reasons">
          <span className="match-reason">✓ {tr('Same category', 'ប្រភេទដូចគ្នា')}</span>
          <span className="match-reason">✓ {tr('Similar location', 'ទីតាំងស្រដៀងគ្នា')}</span>
          <span className="match-reason">✓ {tr('Similar description', 'ការពិពណ៌នាស្រដៀងគ្នា')}</span>
          <span className="match-reason">✓ {tr('Similar date', 'កាលបរិច្ឆេទស្រដៀងគ្នា')}</span>
        </div>
        <div className="match-actions">
          <button className="btn btn-primary" style={{ background: '#fff', color: 'var(--navy)' }} onClick={() => navigate('/matches')}>
            {tr('View Match', 'មើលការផ្គូផ្គង')}
          </button>
          <button className="btn btn-outline" onClick={() => {}}>
            {tr('Not My Item', 'មិនមែនរបស់ខ្ញុំទេ')}
          </button>
        </div>
      </div>

      <div className="grid grid-4">
        {stats.map((s) => (
          <div className="card stat-card hoverlift" key={s.label}>
            <div className="stat-top">
              <span className="stat-label">{s.label}</span>
              <div className="stat-icon" style={{ background: s.bg }}>
                <Icon name={s.icon} size={18} strokeWidth={2} className="" />
              </div>
            </div>
            <div className="stat-num">{s.value}</div>
            <div className="stat-trend" style={s.neutral ? { color: 'var(--text-2)' } : { color: 'var(--green)' }}>
              {s.neutral ? '' : '↑ '}{s.trend}
            </div>
          </div>
        ))}
      </div>

      <div className="sect-row">
        <h3>{tr('Recent Questions from AskKh', 'សំណួរថ្មីៗពី AskKh')}</h3>
        <span className="link-more" onClick={() => navigate('/forum')}>{tr('View all →', 'មើលទាំងអស់ →')}</span>
      </div>
      <div className="card">
        {QUESTIONS.slice(0, 3).map((q) => <QuestionItem q={q} key={q.id} />)}
      </div>

      <div className="sect-row">
        <h3>{tr('Recent Lost & Found Items', 'វត្ថុថ្មីៗ')}</h3>
        <span className="link-more" onClick={() => navigate('/browse')}>{tr('View all →', 'មើលទាំងអស់ →')}</span>
      </div>
      <div className="grid grid-4">
        {ITEMS.slice(0, 4).map((it) => <ItemCard item={it} key={it.id} />)}
      </div>

      <div className="sect-row">
        <h3>{tr('Location Activity', 'សកម្មភាពទីតាំង')}</h3>
        <span className="link-more" onClick={() => navigate('/admin')}>{tr('Full map →', 'ផែនទីពេញ →')}</span>
      </div>
      <div className="card card-pad">
        <FakeMap />
        <div style={{ display: 'flex', gap: 16, marginTop: 12, fontSize: 12.5, color: 'var(--text-2)', flexWrap: 'wrap' }}>
          <span>🔴 Building A — 24 {tr('reports', 'របាយការណ៍')}</span>
          <span>🟡 Library — 18 {tr('reports', 'របាយការណ៍')}</span>
          <span>🟢 Lab 3 — 12 {tr('reports', 'របាយការណ៍')}</span>
        </div>
      </div>

      <div className="sect-row">
        <h3>{tr('Recent Notifications', 'ការជូនដំណឹងថ្មីៗ')}</h3>
        <span className="link-more" onClick={() => navigate('/notifications')}>{tr('View all →', 'មើលទាំងអស់ →')}</span>
      </div>
      <div className="card">
        {notifications.slice(0, 3).map((n) => (
          <div className={`notif-item ${n.unread ? 'unread' : ''}`} key={n.id}>
            <div className="notif-ic" style={{ background: 'var(--blue-light)' }}>
              <Icon name="search" size={17} />
            </div>
            <div className="notif-txt">
              <div className="t">{tr(n.title, n.titleKm)}</div>
              <div className="s">{tr(n.body, n.bodyKm)}</div>
            </div>
            <div className="notif-time">{n.time}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
