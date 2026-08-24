import React from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function FeedItem({ entry }) {
  const { tr } = useApp()
  const navigate = useNavigate()

  if (entry.kind === 'lostfound') {
    const it = entry.item
    const badgeClass = it.type === 'found' ? 'badge-green' : 'badge-red'
    const badgeTxt = it.type === 'found' ? tr('FOUND', 'រកឃើញ') : tr('LOST', 'បាត់')
    return (
      <div className="qa-item" onClick={() => navigate(`/item/${it.id}`)}>
        <div className="qa-stats">
          <span className={`badge ${badgeClass}`}>{badgeTxt}</span>
        </div>
        {typeof entry.discussionCount === 'number' && (
          <div className="qa-stats">
            <div className="qa-stat-num">{entry.discussionCount}</div>
            <div className="qa-stat-label">{tr('discussion', 'ការពិភាក្សា')}</div>
          </div>
        )}
        <div className="qa-body">
          <div className="qa-title">{it.title}</div>
          <div className="qa-excerpt"><Icon name="pin" size={12} /> {it.loc}</div>
          <div className="qa-meta">
            <span className="qa-tag" style={{ background: 'var(--amber-light)', color: '#B45309' }}>{tr('Lost & Found', 'វត្ថុបាត់ & រកឃើញ')}</span>
            <span>{it.cat}</span>
            <span>·</span>
            <span>{it.time}</span>
          </div>
        </div>
      </div>
    )
  }

  const q = entry.item
  return (
    <div className="qa-item" onClick={() => navigate(`/forum/question/${q.id}`)}>
      <div className="qa-stats">
        <div className="qa-stat-num">{q.votes}</div>
        <div className="qa-stat-label">{tr('votes', 'ឆន្ទៈ')}</div>
      </div>
      <div className="qa-stats">
        <div className={`qa-stat-num ${q.resolved ? 'resolved' : ''}`}>{q.answerCount}</div>
        <div className="qa-stat-label">{tr('answers', 'ចម្លើយ')}</div>
      </div>
      <div className="qa-body">
        <div className="qa-title">{tr(q.title, q.titleKm)}</div>
        <div className="qa-excerpt">{tr(q.body, q.bodyKm)}</div>
        <div className="qa-meta">
          <span className="qa-tag">{q.tag}</span>
          <span>{q.author}</span>
          <span>·</span>
          <span>{q.time}</span>
          <span>·</span>
          <span>👁 {(q.views ?? 0).toLocaleString()}</span>
          {q.resolved && <span className="accepted-ribbon">✓ {tr('Resolved', 'បានដោះស្រាយ')}</span>}
        </div>
      </div>
    </div>
  )
}
