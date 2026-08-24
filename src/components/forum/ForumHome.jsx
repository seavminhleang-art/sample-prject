import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import FeedItem from './FeedItem.jsx'
import { EmptyState, SkeletonCards } from '../common/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { TAGS } from '../../data/mockData.js'
import { getQuestions } from '../../services/forumService.js'
import { getItems } from '../../services/itemsService.js'

const LOST_FOUND_TAG = 'Lost & Found'

export default function ForumHome() {
  const { tr } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('all')
  const [sort, setSort] = useState('newest')
  const [loading, setLoading] = useState(true)
  const [questions, setQuestions] = useState([])
  const [items, setItems] = useState([])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    Promise.all([getQuestions(), getItems()]).then(([qs, its]) => {
      if (cancelled) return
      setQuestions(qs)
      setItems(its)
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [])

  const feed = useMemo(() => {
    // Questions that were asked *about* a specific item (linkedItemId) are
    // folded into that item's row on the Lost & Found side rather than
    // listed twice — that's the actual interaction point between the two
    // sections, surfaced here as a "N community questions" count.
    const linkedCounts = {}
    questions.forEach((q) => {
      if (q.linkedItemId) linkedCounts[q.linkedItemId] = (linkedCounts[q.linkedItemId] || 0) + 1
    })
    const standaloneQuestions = questions.filter((q) => !q.linkedItemId)

    const qEntries = standaloneQuestions.map((q) => ({ kind: 'question', item: q, sortKey: q.id }))
    const iEntries = items.map((it) => ({ kind: 'lostfound', item: it, discussionCount: linkedCounts[it.id] || 0, sortKey: it.id }))

    let all = tag === LOST_FOUND_TAG ? iEntries
      : tag === 'all' ? [...qEntries, ...iEntries]
      : qEntries.filter((e) => e.item.tag === tag)

    all = all.filter((e) => e.item.title.toLowerCase().includes(query.toLowerCase()))

    if (sort === 'votes') all = [...all].sort((a, b) => (b.item.votes || 0) - (a.item.votes || 0))
    if (sort === 'unanswered') all = all.filter((e) => e.kind === 'question' && e.item.answerCount === 0)

    return all
  }, [questions, items, query, tag, sort])

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('AskKh — Forum', 'AskKh — វេទិកា')}</h1>
          <div className="sub">{tr('Ask about academics, campus life, IT issues — or discuss a lost/found item', 'សួរអំពីការសិក្សា ជីវិត campus បញ្ហា IT ឬពិភាក្សាអំពីវត្ថុបាត់/រកឃើញ')}</div>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/forum/ask')}>
          <Icon name="askQuestion" size={16} />
          <span>{tr('Ask a Question', 'សួរសំណួរ')}</span>
        </button>
      </div>

      <div className="searchbar">
        <div className="field">
          <Icon name="search" size={16} />
          <input
            placeholder={tr('Search the community...', 'ស្វែងរកសហគមន៍...')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className="loc-pick" value={sort} onChange={(e) => setSort(e.target.value)} style={{ fontWeight: 500 }}>
          <option value="newest">{tr('Newest', 'ថ្មីៗ')}</option>
          <option value="votes">{tr('Most Voted', 'ឆន្ទៈច្រើនបំផុត')}</option>
          <option value="unanswered">{tr('Unanswered', 'មិនទាន់មានចម្លើយ')}</option>
        </select>
      </div>

      <div className="chips">
        <button className={`chip ${tag === 'all' ? 'active' : ''}`} onClick={() => setTag('all')}>{tr('All', 'ទាំងអស់')}</button>
        {TAGS.map((t) => (
          <button key={t} className={`chip ${tag === t ? 'active' : ''}`} onClick={() => setTag(t)}>{t === LOST_FOUND_TAG ? tr(t, 'វត្ថុបាត់ & រកឃើញ') : t}</button>
        ))}
      </div>

      <div className="card">
        {loading ? (
          <div style={{ padding: 20, display: 'grid', gap: 12 }}><SkeletonCards count={3} /></div>
        ) : feed.length ? (
          feed.map((e) => <FeedItem entry={e} key={`${e.kind}-${e.item.id}`} />)
        ) : (
          <EmptyState icon="askQuestion" span />
        )}
      </div>
    </section>
  )
}
