import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'
import { TAGS } from '../../data/mockData.js'
import { addQuestion } from '../../services/forumService.js'
import { getItemById } from '../../services/itemsService.js'

export default function AskQuestion() {
  const { tr, toast } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const linkedItemId = params.get('linkedItem')

  const [title, setTitle] = useState('')
  const [tag, setTag] = useState(linkedItemId ? 'Lost & Found' : TAGS[0])
  const [body, setBody] = useState('')
  const [posting, setPosting] = useState(false)
  const [linkedItem, setLinkedItem] = useState(null)

  useEffect(() => {
    if (!linkedItemId) return
    getItemById(linkedItemId).then((item) => {
      if (!item) return
      setLinkedItem(item)
      setTitle((t) => t || `Question about: ${item.title}`)
    })
  }, [linkedItemId])

  async function submit() {
    if (!title.trim() || !body.trim()) {
      toast('error', tr('Please fill in a title and details', 'សូមបំពេញចំណងជើង និងព័ត៌មានលម្អិត'))
      return
    }
    setPosting(true)
    try {
      const id = await addQuestion({ title, tag, body, author: 'Dara Chan', linkedItemId: linkedItemId || null })
      toast('success', tr('Your question was posted!', 'សំណួររបស់អ្នកត្រូវបានប្រកាស!'))
      navigate(linkedItemId ? `/item/${linkedItemId}` : `/forum/question/${id}`)
    } catch (e) {
      toast('error', tr('Could not post your question — try again', 'មិនអាចប្រកាសសំណួររបស់អ្នកបានទេ — សូមព្យាយាមម្តងទៀត'))
    } finally {
      setPosting(false)
    }
  }

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{tr('Ask a Question', 'សួរសំណួរ')}</h1>
          <div className="sub">
            {linkedItem
              ? tr(`Asking about: ${linkedItem.title}`, `សួរអំពី៖ ${linkedItem.title}`)
              : tr('Be specific — clear questions get faster, better answers', 'សូមច្បាស់លាស់ — សំណួរច្បាស់ទទួលបានចម្លើយលឿន និងល្អជាង')}
          </div>
        </div>
      </div>

      <div className="card card-pad">
        {linkedItem && (
          <div className="field-hint" style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16, background: 'var(--amber-light)', color: '#B45309', padding: '10px 12px', borderRadius: 10 }}>
            🔗 {tr('This question will be linked to the item post and shown in its discussion.', 'សំណួរនេះនឹងត្រូវបានភ្ជាប់ទៅប្រកាសវត្ថុ ហើយបង្ហាញនៅក្នុងការពិភាក្សារបស់វា។')}
          </div>
        )}
        <div className="field-group">
          <label>{tr('Title', 'ចំណងជើង')}</label>
          <input
            type="text" value={title} onChange={(e) => setTitle(e.target.value)}
            placeholder={tr('e.g. How do I reset my ISTAD student portal password?', 'ឧ. តើធ្វើដូចម្តេចដើម្បីកំណត់ពាក្យសម្ងាត់ portal សិស្សឡើងវិញ?')}
          />
        </div>
        <div className="field-group">
          <label>{tr('Category', 'ប្រភេទ')}</label>
          <select value={tag} onChange={(e) => setTag(e.target.value)} disabled={Boolean(linkedItem)}>
            {TAGS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div className="field-group">
          <label>{tr('Details', 'ព័ត៌មានលម្អិត')}</label>
          <textarea
            value={body} onChange={(e) => setBody(e.target.value)}
            style={{ minHeight: 140 }}
            placeholder={tr('Give enough context for someone to help — what have you tried already?', 'ផ្តល់បរិបទគ្រប់គ្រាន់ដើម្បីឲ្យអ្នកដទៃជួយបាន — តើអ្នកបានសាកល្បងអ្វីខ្លះរួចហើយ?')}
          />
        </div>
        <div className="wizard-nav" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-primary" onClick={submit} disabled={posting}>
            {posting ? tr('Posting…', 'កំពុងប្រកាស…') : tr('Post Question', 'ប្រកាសសំណួរ')}
          </button>
        </div>
      </div>
    </section>
  )
}
