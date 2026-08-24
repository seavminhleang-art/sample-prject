import React, { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ItemCard from '../common/ItemCard.jsx'
import { EmptyState, SkeletonCards } from '../common/EmptyState.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { ITEMS } from '../../data/mockData.js'

export default function Browse() {
  const { tr } = useApp()
  const [params] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('relevance')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 280)
    return () => clearTimeout(t)
  }, [query, filter, sort])

  const results = useMemo(() => {
    let list = ITEMS.filter(
      (it) => (filter === 'all' || it.type === filter) && it.title.toLowerCase().includes(query.toLowerCase())
    )
    if (sort === 'newest') list = [...list].reverse()
    return list
  }, [query, filter, sort])

  const chips = [
    { id: 'all', en: 'All', km: 'ទាំងអស់' },
    { id: 'lost', en: 'Lost', km: 'បាត់' },
    { id: 'found', en: 'Found', km: 'រកឃើញ' },
  ]

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Browse Items', 'រុករករបស់')}</h1>
          <div className="sub">{tr('Search across all lost and found reports', 'ស្វែងរកគ្រប់របាយការណ៍បាត់ និងបានរកឃើញ')}</div>
        </div>
      </div>

      <div className="searchbar">
        <div className="field">
          <input
            placeholder={tr('Search lost or found items...', 'ស្វែងរកវត្ថុបាត់ ឬបានរកឃើញ...')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select className="loc-pick" value={sort} onChange={(e) => setSort(e.target.value)} style={{ fontWeight: 500 }}>
          <option value="relevance">Relevance</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      <div className="chips">
        {chips.map((c) => (
          <button key={c.id} className={`chip ${filter === c.id ? 'active' : ''}`} onClick={() => setFilter(c.id)}>
            {tr(c.en, c.km)}
          </button>
        ))}
        <button className="chip" onClick={() => {}}>{tr('Filters ⋯', 'តម្រង ⋯')}</button>
      </div>

      <div className="grid grid-4">
        {loading ? <SkeletonCards count={4} /> : results.length ? results.map((it) => <ItemCard item={it} key={it.id} />) : <EmptyState span />}
      </div>
    </section>
  )
}
