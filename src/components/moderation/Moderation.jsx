import React, { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { INITIAL_MOD_ROWS } from '../../data/mockData.js'

const STATUS_MAP = {
  pending: { cls: 'badge-amber', en: 'Pending', km: 'កំពុងរង់ចាំ' },
  flagged: { cls: 'badge-red', en: 'Flagged', km: 'បានសម្គាល់' },
  suspicious: { cls: 'badge-red', en: 'Suspicious', km: 'គួរឲ្យសង្ស័យ' },
}

export default function Moderation() {
  const { tr, toast } = useApp()
  const [rows, setRows] = useState(INITIAL_MOD_ROWS)

  function act(idx, action) {
    setRows((r) => r.filter((_, i) => i !== idx))
    toast(action === 'approve' ? 'success' : 'error', action === 'approve' ? tr('Post approved', 'ប្រកាសត្រូវបានអនុម័ត') : tr('Post rejected', 'ប្រកាសត្រូវបានបដិសេធ'))
  }

  const kpis = [
    { label: tr('Pending Approval', 'រង់ចាំការអនុម័ត'), value: 12, color: 'var(--blue)' },
    { label: tr('Flagged Content', 'ខ្លឹមសារត្រូវបានសម្គាល់'), value: 5, color: 'var(--red)' },
    { label: tr('Suspicious Reports', 'របាយការណ៍គួរឲ្យសង្ស័យ'), value: 3, color: '#B45309' },
    { label: tr('Expiring Posts', 'ប្រកាសជិតផុតកំណត់'), value: 18, color: 'var(--text-2)' },
  ]

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Moderation', 'ការត្រួតពិនិត្យ')}</h1>
          <div className="sub">{tr('Review posts, flags, and claims to keep the platform safe', 'ត្រួតពិនិត្យប្រកាស ការសម្គាល់ និងការទាមទារ')}</div>
        </div>
      </div>

      <div className="grid grid-4">
        {kpis.map((k) => (
          <div className="card stat-card hoverlift" key={k.label}>
            <span className="stat-label">{k.label}</span>
            <div className="stat-num" style={{ color: k.color }}>{k.value}</div>
          </div>
        ))}
      </div>

      <div className="sect-row"><h3>{tr('Moderation Queue', 'ជួរត្រួតពិនិត្យ')}</h3></div>
      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{tr('Post', 'ប្រកាស')}</th>
                <th>{tr('Reporter', 'អ្នករាយការណ៍')}</th>
                <th>{tr('Type', 'ប្រភេទ')}</th>
                <th>{tr('Flags', 'ការសម្គាល់')}</th>
                <th>{tr('Status', 'ស្ថានភាព')}</th>
                <th>{tr('Submitted', 'បានដាក់ស្នើ')}</th>
                <th>{tr('Actions', 'សកម្មភាព')}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, idx) => {
                const s = STATUS_MAP[r.status]
                return (
                  <tr key={r.post}>
                    <td><span className="mini-thumb" />{r.post}</td>
                    <td>{r.reporter}</td>
                    <td>{r.type}</td>
                    <td>{r.flags > 0 ? <span className="badge badge-red">{r.flags}</span> : '—'}</td>
                    <td><span className={`badge ${s.cls}`}>{tr(s.en, s.km)}</span></td>
                    <td className="time-ago">2h ago</td>
                    <td>
                      <div className="row-actions">
                        <button className="btn btn-sm btn-outline" onClick={() => toast('info', 'Opening review panel')}>{tr('Review', 'ត្រួតពិនិត្យ')}</button>
                        <button className="btn btn-sm btn-green-ghost" onClick={() => act(idx, 'approve')}>{tr('Approve', 'អនុម័ត')}</button>
                        <button className="btn btn-sm btn-danger-ghost" onClick={() => act(idx, 'reject')}>{tr('Reject', 'បដិសេធ')}</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
