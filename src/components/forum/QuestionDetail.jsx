import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { getQuestionById, getAnswers, addAnswer, acceptAnswer, upvoteQuestion, voteAnswer } from '../../services/forumService.js'

export default function QuestionDetail() {
  const { id } = useParams()
  const { tr, toast } = useApp()
  const navigate = useNavigate()

  const [question, setQuestion] = useState(null)
  const [answers, setAnswers] = useState([])
  const [loading, setLoading] = useState(true)
  const [myQuestionVote, setMyQuestionVote] = useState(0) // -1, 0, 1
  const [myAnswerVotes, setMyAnswerVotes] = useState({}) // answerId -> -1|0|1
  const [draft, setDraft] = useState('')
  const [posting, setPosting] = useState(false)

  async function load() {
    setLoading(true)
    const [q, a] = await Promise.all([getQuestionById(id), getAnswers(id)])
    setQuestion(q)
    setAnswers(a)
    setLoading(false)
  }

  useEffect(() => { load() }, [id])

  async function voteQuestion(dir) {
    const prev = myQuestionVote
    const next = prev === dir ? 0 : dir
    const delta = next - prev
    setMyQuestionVote(next)
    setQuestion((q) => ({ ...q, votes: q.votes + delta }))
    await upvoteQuestion(id, delta)
  }

  async function voteOnAnswer(answerId, dir) {
    const prev = myAnswerVotes[answerId] || 0
    const next = prev === dir ? 0 : dir
    const delta = next - prev
    setMyAnswerVotes((m) => ({ ...m, [answerId]: next }))
    setAnswers((list) => list.map((a) => (a.id === answerId ? { ...a, votes: a.votes + delta } : a)))
    await voteAnswer(id, answerId, delta)
  }

  async function postAnswer() {
    if (!draft.trim()) {
      toast('error', tr('Write an answer before posting', 'សូមសរសេរចម្លើយមុននឹងប្រកាស'))
      return
    }
    setPosting(true)
    try {
      await addAnswer(id, { author: 'Dara Chan', body: draft })
      setDraft('')
      toast('success', tr('Your answer was posted', 'ចម្លើយរបស់អ្នកត្រូវបានប្រកាស'))
      await load()
    } finally {
      setPosting(false)
    }
  }

  async function accept(answerId) {
    await acceptAnswer(id, answerId)
    toast('success', tr('Marked as accepted answer', 'បានសម្គាល់ជាចម្លើយដែលបានទទួលយក'))
    await load()
  }

  if (loading || !question) {
    return (
      <section>
        <div className="page-head">
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/forum')}>← {tr('Back to Forum', 'ត្រឡប់ទៅវេទិកា')}</button>
        </div>
        <div className="card card-pad"><div className="skel" style={{ height: 140 }} /></div>
      </section>
    )
  }

  // Stack-Overflow-style ordering: accepted answer pinned first, then by score.
  const sortedAnswers = [...answers].sort((a, b) => (b.accepted - a.accepted) || (b.votes - a.votes))

  return (
    <section>
      <div className="page-head">
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/forum')}>
          ← {tr('Back to Forum', 'ត្រឡប់ទៅវេទិកា')}
        </button>
      </div>

      <div className="card card-pad" style={{ display: 'flex', gap: 18 }}>
        <div className="vote-widget">
          <button className="vote-btn" onClick={() => voteQuestion(1)} style={myQuestionVote === 1 ? { background: 'var(--blue-light)', color: 'var(--blue)', borderColor: '#93C5FD' } : undefined}>
            <Icon name="chevUp" size={16} />
          </button>
          <div className="vote-num">{question.votes}</div>
          <button className="vote-btn" onClick={() => voteQuestion(-1)} style={myQuestionVote === -1 ? { background: 'var(--red-light)', color: 'var(--red)', borderColor: '#F5C4C4' } : undefined}>
            <Icon name="chevDown" size={16} />
          </button>
        </div>
        <div style={{ flex: 1 }}>
          <span className="qa-tag">{question.tag}</span>
          <h2 style={{ fontSize: 19, marginTop: 10 }}>{tr(question.title, question.titleKm)}</h2>
          <div className="qa-meta" style={{ margin: '8px 0 14px' }}>
            <span>{question.author}</span><span>·</span><span>{question.time}</span>
            <span>·</span><span>👁 {(question.views ?? 0).toLocaleString()} {tr('views', 'ចំនួនអ្នកមើល')}</span>
            {question.resolved && <span className="accepted-ribbon">✓ {tr('Resolved', 'បានដោះស្រាយ')}</span>}
          </div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--text)' }}>{tr(question.body, question.bodyKm)}</p>
        </div>
      </div>

      <div className="sect-row">
        <h3>{answers.length} {tr('Answers', 'ចម្លើយ')}</h3>
        {answers.length > 1 && <span className="field-hint">{tr('Sorted by score — accepted answer first', 'តម្រៀបតាមពិន្ទុ — ចម្លើយដែលបានទទួលយកមុនគេ')}</span>}
      </div>
      <div className="card card-pad">
        {sortedAnswers.length === 0 && (
          <div className="empty">
            <Icon name="forum" size={40} strokeWidth={1.5} />
            <b>{tr('No answers yet', 'មិនទាន់មានចម្លើយទេ')}</b>
            <span>{tr('Be the first to help out', 'ក្លាយជាមនុស្សដំបូងដែលជួយ')}</span>
          </div>
        )}
        {sortedAnswers.map((a) => {
          const myVote = myAnswerVotes[a.id] || 0
          return (
            <div className="answer-item" key={a.id}>
              <div className="vote-widget" style={{ width: 40 }}>
                <button className="vote-btn" style={{ width: 30, height: 26, ...(myVote === 1 ? { background: 'var(--blue-light)', color: 'var(--blue)', borderColor: '#93C5FD' } : {}) }} onClick={() => voteOnAnswer(a.id, 1)}>
                  <Icon name="chevUp" size={13} />
                </button>
                <div className="vote-num" style={{ fontSize: 13 }}>{a.votes}</div>
                <button className="vote-btn" style={{ width: 30, height: 26, ...(myVote === -1 ? { background: 'var(--red-light)', color: 'var(--red)', borderColor: '#F5C4C4' } : {}) }} onClick={() => voteOnAnswer(a.id, -1)}>
                  <Icon name="chevDown" size={13} />
                </button>
              </div>
              <div className="answer-body">
                <div className="answer-head">
                  <span className="answer-author">{a.author}</span>
                  <span className="answer-time">{a.time}</span>
                  {a.accepted && <span className="accepted-ribbon"><Icon name="check" size={11} strokeWidth={3} /> {tr('Accepted', 'បានទទួលយក')}</span>}
                </div>
                <p className="answer-text">{tr(a.body, a.bodyKm)}</p>
                {!a.accepted && (
                  <button className="btn btn-outline btn-sm" style={{ marginTop: 8 }} onClick={() => accept(a.id)}>
                    {tr('Mark as Accepted', 'សម្គាល់ថាបានទទួលយក')}
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      <div className="sect-row"><h3>{tr('Your Answer', 'ចម្លើយរបស់អ្នក')}</h3></div>
      <div className="card card-pad">
        <div className="field-group">
          <textarea
            value={draft} onChange={(e) => setDraft(e.target.value)}
            style={{ minHeight: 110 }}
            placeholder={tr('Share what you know...', 'ចែករំលែកអ្វីដែលអ្នកដឹង...')}
          />
        </div>
        <div className="wizard-nav" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-primary" onClick={postAnswer} disabled={posting}>
            {posting ? tr('Posting…', 'កំពុងប្រកាស…') : tr('Post Answer', 'ប្រកាសចម្លើយ')}
          </button>
        </div>
      </div>
    </section>
  )
}
