import React, { useState } from 'react'
import ItemCard from '../common/ItemCard.jsx'
import QuestionItem from '../forum/QuestionItem.jsx'
import { EmptyState } from '../common/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { ITEMS, QUESTIONS } from '../../data/mockData.js'

export default function Profile() {
  const { tr } = useApp()
  const [tab, setTab] = useState('questions')

  const tabs = [
    { id: 'questions', en: 'My Questions', km: 'សំណួររបស់ខ្ញុំ' },
    { id: 'answers', en: 'My Answers', km: 'ចម្លើយរបស់ខ្ញុំ' },
    { id: 'lost', en: 'My Lost Items', km: 'វត្ថុបាត់របស់ខ្ញុំ' },
    { id: 'found', en: 'My Found Items', km: 'វត្ថុរកឃើញរបស់ខ្ញុំ' },
    { id: 'claims', en: 'My Claims', km: 'ការទាមទាររបស់ខ្ញុំ' },
  ]

  let list = []
  let mode = 'items'
  if (tab === 'questions') { mode = 'questions'; list = QUESTIONS.filter((q) => q.author === 'Dara Chan') }
  if (tab === 'answers') { mode = 'questions'; list = QUESTIONS.filter((q) => q.id === 4) } // demo: questions Dara answered
  if (tab === 'lost') list = ITEMS.filter((i) => i.type === 'lost')
  if (tab === 'found') list = ITEMS.filter((i) => i.type === 'found')
  if (tab === 'claims') list = ITEMS.filter((i) => i.status === 'Claim Pending')

  // Stack-Overflow-style reputation: +5 per upvote on your own questions,
  // plus a base amount for other community activity (answers, claims, etc.)
  const myQuestions = QUESTIONS.filter((q) => q.author === 'Dara Chan')
  const reputation = 120 + myQuestions.reduce((sum, q) => sum + q.votes * 5, 0)

  const badges = [
    { icon: '🏅', en: 'First Return', km: 'ការប្រគល់ជូនវិញលើកដំបូង' },
    { icon: '🏆', en: 'Helpful Finder', km: 'អ្នករកឃើញជាប្រយោជន៍' },
    { icon: '💡', en: 'Top Answerer', km: 'អ្នកឆ្លើយឆ្នើម' },
    { icon: '⭐', en: 'Community Contributor', km: 'អ្នករួមចំណែកសហគមន៍' },
  ]

  return (
    <section>
      <div className="page-head">
        <div><h1>{tr('Profile & Activity', 'ប្រវត្តិរូប និងសកម្មភាព')}</h1></div>
      </div>

      <div className="grid grid-2" style={{ gridTemplateColumns: '320px 1fr' }}>
        <div className="card card-pad" style={{ textAlign: 'center' }}>
          <div className="avatar" style={{ width: 76, height: 76, fontSize: 28, margin: '0 auto 14px' }}>D</div>
          <h3 style={{ fontSize: 16 }}>Dara Chan</h3>
          <div style={{ fontSize: 12.5, color: 'var(--text-2)', margin: '4px 0 10px' }}>dara.chan@istad.edu.kh</div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
            <span className="badge badge-blue"><span className="badge-dot" /> {tr('Verified ISTAD Member', 'សមាជិកបានផ្ទៀងផ្ទាត់ ISTAD')}</span>
            <span className="badge badge-amber">⭐ {reputation.toLocaleString()} {tr('reputation', 'កេរ្តិ៍ឈ្មោះ')}</span>
          </div>

          <div style={{ marginTop: 18, textAlign: 'left' }}>
            <div className="field-hint" style={{ marginBottom: 8, fontWeight: 600, color: 'var(--text)' }}>{tr('Contribution Badges', 'ស្លាកកិត្តិយស')}</div>
            <div className="grid grid-3" style={{ gap: 8 }}>
              {badges.map((b) => (
                <div className="badge-earn" key={b.en}>
                  <div className="ic">{b.icon}</div>
                  <span>{tr(b.en, b.km)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="chips">
            {tabs.map((t) => (
              <button key={t.id} className={`chip ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>{tr(t.en, t.km)}</button>
            ))}
          </div>
          {mode === 'questions' ? (
            <div className="card">
              {list.length ? list.map((q) => <QuestionItem q={q} key={q.id} />) : <EmptyState icon="askQuestion" span />}
            </div>
          ) : (
            <div className="grid grid-2">
              {list.length ? list.map((it) => <ItemCard item={it} key={it.id} />) : <EmptyState span />}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
