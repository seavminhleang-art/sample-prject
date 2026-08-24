import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import ItemCard from '../common/ItemCard.jsx'
import Modal from '../common/Modal.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { ITEMS } from '../../data/mockData.js'
import { getItemComments, addItemComment } from '../../services/itemsService.js'
import { getQuestionsByLinkedItem } from '../../services/forumService.js'

const TIMELINE_KEYS = [
  { en: 'Claim submitted', km: 'បានដាក់ស្នើការទាមទារ', s: 'Aug 19, 10:02 AM', done: true },
  { en: 'Claim approved', km: 'ការទាមទារត្រូវបានអនុម័ត', s: 'Aug 19, 2:40 PM', done: true },
  { en: 'Item held at ISTAD office', km: 'ដាក់នៅការិយាល័យ ISTAD', s: 'Aug 19, 3:00 PM', done: true, current: true },
  { en: 'Handover scheduled', km: 'បានកំណត់ពេលប្រគល់ជូនវិញ', s: 'Pending', done: false },
  { en: 'Item returned', km: 'វត្ថុត្រូវបានប្រគល់ជូនវិញ', s: 'Pending', done: false },
]

export default function ItemDetail() {
  const { id } = useParams()
  const { tr, toast } = useApp()
  const navigate = useNavigate()
  const item = ITEMS.find((i) => String(i.id) === id) || ITEMS[0]

  const [claimOpen, setClaimOpen] = useState(false)
  const [matchOpen, setMatchOpen] = useState(false)
  const [claimText, setClaimText] = useState('')
  const [attempts, setAttempts] = useState(1)
  const [expiresInDays, setExpiresInDays] = useState(item.expiresInDays)
  const [extended, setExtended] = useState(item.extended)

  const [comments, setComments] = useState([])
  const [linkedQuestions, setLinkedQuestions] = useState([])
  const [draft, setDraft] = useState('')
  const [posting, setPosting] = useState(false)

  async function loadDiscussion() {
    const [c, q] = await Promise.all([getItemComments(item.id), getQuestionsByLinkedItem(item.id)])
    setComments(c)
    setLinkedQuestions(q)
  }
  useEffect(() => { loadDiscussion() }, [item.id])

  function extendListing() {
    setExpiresInDays((d) => d + 30)
    setExtended(true)
    toast('success', tr('Listing extended by 30 days', 'ការប្រកាសត្រូវបានបន្តរយៈពេល ៣០ ថ្ងៃទៀត'))
  }

  const badgeClass = item.type === 'found' ? 'badge-green' : 'badge-red'
  const badgeTxt = item.type === 'found' ? tr('FOUND', 'រកឃើញ') : tr('LOST', 'បាត់')

  function submitClaim() {
    if (!claimText.trim()) {
      toast('error', tr('Please describe a detail first', 'សូមបញ្ចូលព័ត៌មានលម្អិត'))
      return
    }
    setClaimOpen(false)
    setClaimText('')
    toast('success', tr('Your claim was submitted for review', 'ការទាមទាររបស់អ្នកត្រូវបានដាក់ស្នើ'))
  }

  async function postComment() {
    if (!draft.trim()) {
      toast('error', tr('Write a comment before posting', 'សូមសរសេរមតិយោបល់មុននឹងប្រកាស'))
      return
    }
    setPosting(true)
    try {
      await addItemComment(item.id, { author: 'Dara Chan', body: draft })
      setDraft('')
      await loadDiscussion()
      toast('success', tr('Comment posted', 'មតិយោបល់ត្រូវបានប្រកាស'))
    } finally {
      setPosting(false)
    }
  }

  return (
    <section>
      <div className="page-head">
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/browse')}>
          ← {tr('Back to results', 'ត្រឡប់ទៅលទ្ធផល')}
        </button>
      </div>

      <div className="detail-grid">
        <div>
          <div className="gallery-main"><Icon name="photo" size={56} strokeWidth={1.5} /></div>
          <div className="gallery-thumbs"><div className="active" /><div /><div /></div>

          <div className="sect-row" style={{ marginTop: 26 }}>
            <h3>{tr('Smart Matches', 'ការផ្គូផ្គងឆ្លាតវៃ')}</h3>
          </div>
          <div className="grid grid-2">
            {ITEMS.filter((i) => i.match).slice(0, 2).map((it) => <ItemCard item={it} key={it.id} />)}
          </div>

          <div className="sect-row"><h3>{tr('Timeline', 'ពេលវេលា')}</h3></div>
          <div className="card card-pad">
            <div className="timeline">
              {TIMELINE_KEYS.map((s, i) => (
                <div className={`tl-step ${s.done ? 'done' : ''} ${s.current ? 'current' : ''}`} key={i}>
                  <div className="tl-dot">{s.done && <Icon name="check" size={11} strokeWidth={3} />}</div>
                  <div className="tl-txt">
                    <div className="t">{tr(s.en, s.km)}</div>
                    <div className="s">{s.s}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== AskKh-powered discussion — the real interaction point ===== */}
          <div className="sect-row">
            <h3>{tr('Community Discussion', 'ការពិភាក្សាសហគមន៍')}</h3>
            <span className="link-more" onClick={() => navigate(`/forum/ask?linkedItem=${item.id}`)}>
              {tr('Ask a full question →', 'សួរសំណួរពេញលេញ →')}
            </span>
          </div>
          <div className="card card-pad">
            {linkedQuestions.length > 0 && (
              <div style={{ marginBottom: 14 }}>
                {linkedQuestions.map((q) => (
                  <div key={q.id} className="qa-tag" style={{ display: 'inline-flex', cursor: 'pointer', marginRight: 8, marginBottom: 8 }} onClick={() => navigate(`/forum/question/${q.id}`)}>
                    💬 {tr(q.title, q.titleKm)}
                  </div>
                ))}
              </div>
            )}
            {comments.length === 0 && linkedQuestions.length === 0 && (
              <div className="empty" style={{ padding: '20px 0' }}>
                <Icon name="forum" size={36} strokeWidth={1.5} />
                <b>{tr('No discussion yet', 'មិនទាន់មានការពិភាក្សាទេ')}</b>
                <span>{tr('Ask the finder/owner a question below', 'សួរអ្នករកឃើញ/ម្ចាស់ខាងក្រោម')}</span>
              </div>
            )}
            {comments.map((c) => (
              <div className="answer-item" key={c.id}>
                <div className="answer-body">
                  <div className="answer-head">
                    <span className="answer-author">{c.author}</span>
                    <span className="answer-time">{c.time}</span>
                  </div>
                  <p className="answer-text">{c.body}</p>
                </div>
              </div>
            ))}
            <div className="field-group" style={{ marginTop: comments.length ? 14 : 0, marginBottom: 10 }}>
              <textarea
                value={draft} onChange={(e) => setDraft(e.target.value)}
                style={{ minHeight: 70 }}
                placeholder={tr('Ask a quick question about this item...', 'សួរសំណួរខ្លីៗអំពីវត្ថុនេះ...')}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-outline btn-sm" onClick={postComment} disabled={posting}>
                {posting ? tr('Posting…', 'កំពុងប្រកាស…') : tr('Post Comment', 'ប្រកាសមតិយោបល់')}
              </button>
            </div>
          </div>
        </div>

        <div>
          <div className="card card-pad">
            <span className={`badge ${badgeClass}`}>{badgeTxt}</span>
            <h2 style={{ fontSize: 19, marginTop: 10 }}>{item.title}</h2>
            <div style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 6, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div>📦 {item.cat}</div>
              <div>📍 {item.loc}</div>
              <div>🕓 {item.time}</div>
            </div>
            <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
              <span className="badge badge-blue">{item.status}</span>
            </div>
            {typeof expiresInDays === 'number' && (
              <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, background: expiresInDays <= 7 ? 'var(--amber-light)' : 'var(--bg)', borderRadius: 10, padding: '10px 12px' }}>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: expiresInDays <= 7 ? '#B45309' : 'var(--text-2)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Icon name="clock" size={14} />
                  {tr('Expires in {n} days', 'ផុតកំណត់ក្នុង {n} ថ្ងៃ').replace('{n}', expiresInDays)}
                </span>
                {!extended && (
                  <button className="btn btn-outline btn-sm" onClick={extendListing}>{tr('Extend Once', 'បន្តម្តង')}</button>
                )}
              </div>
            )}
            <p style={{ fontSize: 13, color: 'var(--text-2)', marginTop: 14, lineHeight: 1.6 }}>
              {tr(
                'Found near Room 204 with a black protective sleeve. Has a small identifying mark near the base.',
                'បានរកឃើញនៅជិត Room 204 ជាមួយអាវរបាំងពណ៌ខ្មៅ។ មានស្នាមប្រឡាក់តូចមួយនៅផ្នែកខាងក្រោម។'
              )}
            </p>
            <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={() => { setAttempts(1); setClaimOpen(true) }}>
              {tr('Claim This Item', 'ទាមទារវត្ថុនេះ')}
            </button>
            <button className="btn btn-outline btn-block" style={{ marginTop: 8 }} onClick={() => navigate(`/forum/ask?linkedItem=${item.id}`)}>
              {tr('Ask the Community', 'សួរសហគមន៍')}
            </button>
          </div>

          <div className="locked-note">
            <Icon name="lock" size={16} />
            <span>{tr('Some identifying details are hidden for verification.', 'ព័ត៌មានសម្គាល់មួយចំនួនត្រូវបានលាក់ដើម្បីផ្ទៀងផ្ទាត់។')}</span>
          </div>
        </div>
      </div>

      {/* Claim / verification modal */}
      <Modal
        open={claimOpen}
        onClose={() => setClaimOpen(false)}
        title={tr('Claim This Item', 'ទាមទារវត្ថុនេះ')}
        footer={(
          <>
            <button className="btn btn-outline" onClick={() => setClaimOpen(false)}>{tr('Cancel', 'បោះបង់')}</button>
            <button className="btn btn-primary" onClick={submitClaim}>{tr('Submit Claim', 'ដាក់ស្នើការទាមទារ')}</button>
          </>
        )}
      >
        <p style={{ fontSize: 13.5, color: 'var(--text-2)', marginBottom: 12 }}>
          {tr('Describe a unique detail that only the owner would know.', 'ពិពណ៌នាព័ត៌មានលម្អិតតែមួយគត់ដែលមានតែម្ចាស់ដឹង។')}
        </p>
        <div className="field-group">
          <textarea
            value={claimText}
            onChange={(e) => setClaimText(e.target.value)}
            placeholder="e.g. There is a small scratch near the bottom-left corner..."
          />
        </div>
        <div className="field-hint" style={{ marginBottom: 6 }}>
          {attempts} {tr('of 3 verification attempts used', 'ក្នុងចំណោម ៣ ដងផ្ទៀងផ្ទាត់ដែលបានប្រើ')}
        </div>
        <div className="attempt-track">
          {[0, 1, 2].map((i) => <span key={i} className={i < attempts ? 'used' : ''} />)}
        </div>
      </Modal>

      {/* Match comparison modal */}
      <Modal
        open={matchOpen}
        onClose={() => setMatchOpen(false)}
        title={tr('Compare Match', 'ប្រៀបធៀបការផ្គូផ្គង')}
        width={640}
        footer={(
          <>
            <button className="btn btn-danger-ghost" onClick={() => { setMatchOpen(false); toast('info', 'Marked as not a match') }}>
              {tr('Not a Match', 'មិនមែនការផ្គូផ្គង')}
            </button>
            <button className="btn btn-primary" onClick={() => { setMatchOpen(false); toast('success', 'Match confirmed — you can now claim this item') }}>
              {tr('Confirm Match', 'បញ្ជាក់ការផ្គូផ្គង')}
            </button>
          </>
        )}
      >
        <div className="compare-grid">
          <div className="compare-col">
            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', marginBottom: 8 }}>{tr('LOST ITEM', 'វត្ថុបាត់')}</div>
            <div className="thumb"><Icon name="photo" size={26} strokeWidth={1.5} /></div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Black Lenovo Laptop</div>
            <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 4 }}>Electronics · Aug 18, 2026</div>
            <div style={{ fontSize: 12, color: 'var(--text-2)' }}>ISTAD Building, Floor 2</div>
          </div>
          <div className="compare-mid">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="34" stroke="#E2E8F0" strokeWidth="7" fill="none" />
              <circle cx="42" cy="42" r="34" stroke="var(--green)" strokeWidth="7" fill="none" strokeLinecap="round" transform="rotate(-90 42 42)" strokeDasharray="213" strokeDashoffset="13" />
              <text x="42" y="47" textAnchor="middle" fontSize="16" fontWeight="800" fill="var(--navy)">94%</text>
            </svg>
            <div style={{ fontSize: 11, color: 'var(--text-2)', fontWeight: 600 }}>{tr('Match Score', 'ពិន្ទុផ្គូផ្គង')}</div>
          </div>
          <div className="compare-col">
            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-2)', textTransform: 'uppercase', marginBottom: 8 }}>{tr('FOUND ITEM', 'វត្ថុរកឃើញ')}</div>
            <div className="thumb"><Icon name="photo" size={26} strokeWidth={1.5} /></div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>Black Lenovo ThinkPad</div>
            <div style={{ fontSize: 12, color: 'var(--text-2)', marginTop: 4 }}>Electronics · Aug 19, 2026</div>
            <div style={{ fontSize: 12, color: 'var(--text-2)' }}>ISTAD Building, Floor 2</div>
          </div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div className="field-hint" style={{ fontWeight: 600, color: 'var(--text)', marginBottom: 6 }}>{tr('Matching keywords', 'ពាក្យគន្លឹះដែលត្រូវគ្នា')}</div>
          {['Lenovo', 'Black', 'Laptop', 'Floor 2', 'Charger attached'].map((k) => <span className="kw" key={k}>{k}</span>)}
        </div>
      </Modal>
    </section>
  )
}
