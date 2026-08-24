import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'

export default function QuestionItem({ q }) {
  const { tr } = useApp()
  const navigate = useNavigate()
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
