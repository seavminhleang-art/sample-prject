import React, { useState } from 'react'
import Modal from '../common/Modal.jsx'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { ITEMS } from '../../data/mockData.js'

export default function SmartMatches() {
  const { tr, toast } = useApp()
  const [openId, setOpenId] = useState(null)
  const scored = ITEMS.filter((i) => i.match).sort((a, b) => b.match - a.match)

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Smart Matches', 'ការផ្គូផ្គងឆ្លាតវៃ')}</h1>
          <div className="sub">{tr('Automatically compared using category, location, date and description', 'ប្រៀបធៀបដោយស្វ័យប្រវត្តិដោយប្រើប្រភេទ ទីតាំង កាលបរិច្ឆេទ និងការពិពណ៌នា')}</div>
        </div>
      </div>

      <div className="grid grid-3">
        {scored.map((it) => (
          <div className="card card-pad hoverlift" style={{ cursor: 'pointer' }} key={it.id} onClick={() => setOpenId(it.id)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span className="badge badge-blue">{it.match}% {tr('Match', 'ត្រូវគ្នា')}</span>
              <span className="time-ago">{it.time}</span>
            </div>
            <div className="progress-track" style={{ marginBottom: 12 }}>
              <div className="progress-fill" style={{ width: `${it.match}%`, background: it.match > 85 ? 'var(--green)' : it.match > 60 ? 'var(--amber)' : 'var(--red)' }} />
            </div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{it.title}</div>
            <div className="item-meta" style={{ marginTop: 6 }}>📍 {it.loc}</div>
            <button className="btn btn-outline btn-sm btn-block" style={{ marginTop: 14 }}>{tr('View Comparison', 'មើលការប្រៀបធៀប')}</button>
          </div>
        ))}
      </div>

      <Modal
        open={openId !== null}
        onClose={() => setOpenId(null)}
        title={tr('Compare Match', 'ប្រៀបធៀបការផ្គូផ្គង')}
        width={640}
        footer={(
          <>
            <button className="btn btn-danger-ghost" onClick={() => { setOpenId(null); toast('info', 'Marked as not a match') }}>
              {tr('Not a Match', 'មិនមែនការផ្គូផ្គង')}
            </button>
            <button className="btn btn-primary" onClick={() => { setOpenId(null); toast('success', 'Match confirmed') }}>
              {tr('Confirm Match', 'បញ្ជាក់ការផ្គូផ្គង')}
            </button>
          </>
        )}
      >
        <div className="compare-grid">
          <div className="compare-col">
            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', marginBottom: 8 }}>{tr('LOST ITEM', 'វត្ថុបាត់')}</div>
            <div className="thumb"><Icon name="photo" size={26} strokeWidth={1.5} /></div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>{ITEMS.find((i) => i.id === openId)?.title}</div>
          </div>
          <div className="compare-mid">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="34" stroke="#E2E8F0" strokeWidth="7" fill="none" />
              <circle cx="42" cy="42" r="34" stroke="var(--green)" strokeWidth="7" fill="none" strokeLinecap="round" transform="rotate(-90 42 42)" strokeDasharray="213" strokeDashoffset="13" />
              <text x="42" y="47" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--navy)">{ITEMS.find((i) => i.id === openId)?.match}%</text>
            </svg>
            <div style={{ fontSize: 11, color: 'var(--text-2)', fontWeight: 600 }}>{tr('Match Score', 'ពិន្ទុផ្គូផ្គង')}</div>
          </div>
          <div className="compare-col">
            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', marginBottom: 8 }}>{tr('FOUND ITEM', 'វត្ថុរកឃើញ')}</div>
            <div className="thumb"><Icon name="photo" size={26} strokeWidth={1.5} /></div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>—</div>
          </div>
        </div>
      </Modal>
    </section>
  )
}
