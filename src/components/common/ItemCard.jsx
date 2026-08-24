import React from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

export default function ItemCard({ item }) {
  const { tr } = useApp()
  const navigate = useNavigate()
  const badgeClass = item.type === 'found' ? 'badge-green' : 'badge-red'
  const badgeTxt = item.type === 'found' ? tr('FOUND', 'រកឃើញ') : tr('LOST', 'បាត់')

  return (
    <div className="card item-card hoverlift" style={{ cursor: 'pointer' }} onClick={() => navigate(`/item/${item.id}`)}>
      <div className="item-thumb">
        <Icon name="photo" size={38} strokeWidth={1.5} />
        <span className={`tag badge ${badgeClass}`}>{badgeTxt}</span>
        {item.match ? <span className="match-tag">{item.match}%</span> : null}
      </div>
      <div className="item-body">
        <div className="item-title">{item.title}</div>
        <div className="item-meta"><Icon name="grid" size={12} />{item.cat}</div>
        <div className="item-meta"><Icon name="pin" size={12} />{item.loc}</div>
        {typeof item.expiresInDays === 'number' && item.expiresInDays <= 7 && (
          <div className="item-meta" style={{ color: '#B45309', fontWeight: 600 }}>
            <Icon name="clock" size={12} />{tr('Expires in {n} days', 'ផុតកំណត់ក្នុង {n} ថ្ងៃ').replace('{n}', item.expiresInDays)}
          </div>
        )}
        <div className="item-foot">
          <span className="badge badge-gray">{item.status}</span>
          <span className="time-ago">{item.time}</span>
        </div>
      </div>
    </div>
  )
}
