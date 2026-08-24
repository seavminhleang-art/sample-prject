import React, { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../icons/Icon.jsx'
import FakeMap from '../common/FakeMap.jsx'
import { useApp } from '../../context/AppContext.jsx'
import { TYPE_OPTIONS, WIZ_STEPS } from '../../data/mockData.js'
import { hasContactInfo, maskContactInfo } from '../../utils/contentSafety.js'
import { addItem } from '../../services/itemsService.js'

export default function ReportWizard() {
  const { tr, toast, dailyPostsUsed, maxDailyPosts, useDailyPost } = useApp()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const reportType = params.get('type') === 'found' ? 'found' : 'lost'

  const [step, setStep] = useState(0)
  const [data, setData] = useState({ category: '', title: '', desc: '' })
  const [posting, setPosting] = useState(false)

  const limitReached = dailyPostsUsed >= maxDailyPosts
  const descHasContact = hasContactInfo(data.desc)

  async function next() {
    if (limitReached) {
      toast('error', tr('Daily posting limit reached — try again tomorrow', 'អ្នកបានប្រកាសដល់កម្រិតកំណត់ថ្ងៃនេះហើយ — សូមព្យាយាមម្តងទៀតនៅថ្ងៃស្អែក'))
      return
    }
    if (step === 0 && !data.category) {
      toast('error', tr('Please select an item type', 'សូមជ្រើសរើសប្រភេទវត្ថុ'))
      return
    }
    if (step === WIZ_STEPS.length - 1) {
      setPosting(true)
      try {
        await addItem({
          title: data.title || 'Black Lenovo Laptop',
          type: reportType,
          cat: data.category || 'Electronics',
          loc: 'ISTAD Building / Floor 2 / Room 204',
          desc: maskContactInfo(data.desc),
        })
        useDailyPost()
        toast('success', tr('Your report has been published!', 'របាយការណ៍របស់អ្នកត្រូវបានផ្សព្វផ្សាយ!'))
        navigate('/')
      } finally {
        setPosting(false)
      }
      return
    }
    setStep((s) => Math.min(s + 1, WIZ_STEPS.length - 1))
  }
  function back() { setStep((s) => Math.max(s - 1, 0)) }

  return (
    <section>
      <div className="page-head">
        <div>
          <h1>{reportType === 'lost' ? tr('Report Lost Item', 'រាយការណ៍វត្ថុបានបាត់') : tr('Report Found Item', 'រាយការណ៍វត្ថុបានរកឃើញ')}</h1>
          <div className="sub">{tr('A few quick steps — takes under 2 minutes', 'ជំហានខ្លីៗ — ចំណាយពេលតិចជាង ២ នាទី')}</div>
        </div>
      </div>

      <div className="card card-pad" style={{ marginBottom: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
            <span style={{ fontWeight: 600 }}>{tr('Daily posting limit', 'កំណត់ការប្រកាសប្រចាំថ្ងៃ')}</span>
            <span style={{ color: limitReached ? 'var(--red)' : 'var(--text-2)' }}>{dailyPostsUsed} / {maxDailyPosts} {tr('used today', 'បានប្រើថ្ងៃនេះ')}</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${Math.min(100, (dailyPostsUsed / maxDailyPosts) * 100)}%`, background: limitReached ? 'var(--red)' : 'var(--blue)' }} />
          </div>
        </div>
      </div>

      <div className="card card-pad">
        <div className="wizard-steps">
          {WIZ_STEPS.map((s, i) => (
            <React.Fragment key={s.en}>
              <div className={`wstep ${i < step ? 'done' : i === step ? 'current' : ''}`}>
                <div className="circ">{i < step ? '✓' : i + 1}</div>
                <div className="lbl">{tr(s.en, s.km)}</div>
              </div>
              {i < WIZ_STEPS.length - 1 && <div className={`wline ${i < step ? 'done' : ''}`} />}
            </React.Fragment>
          ))}
        </div>

        {step === 0 && (
          <div className="type-grid">
            {TYPE_OPTIONS.map((t) => (
              <div
                key={t.id}
                className={`type-tile ${data.category === t.id ? 'selected' : ''}`}
                onClick={() => setData((d) => ({ ...d, category: t.id }))}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" dangerouslySetInnerHTML={{ __html: t.path }} />
                <span>{tr(t.en, t.km)}</span>
              </div>
            ))}
          </div>
        )}

        {step === 1 && (
          <>
            <div className="field-group">
              <label>{tr('Title', 'ចំណងជើង')}</label>
              <input
                type="text" value={data.title}
                onChange={(e) => setData((d) => ({ ...d, title: e.target.value }))}
                placeholder={tr('e.g. Black Lenovo Laptop', 'ឧ. កាបូបខ្មៅដៃ')}
              />
            </div>
            <div className="field-group">
              <label>{tr('Description', 'ការពិពណ៌នា')}</label>
              <textarea
                value={data.desc}
                onChange={(e) => setData((d) => ({ ...d, desc: e.target.value }))}
                placeholder={tr('Describe the item...', 'ពិពណ៌នាអំពីវត្ថុ...')}
              />
              {descHasContact && (
                <div className="field-hint" style={{ color: '#B45309', display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                  <Icon name="lock" size={13} />
                  {tr('Looks like a phone number — it will be automatically hidden for your safety.', 'ហាក់ដូចជាមានលេខទូរស័ព្ទ — វានឹងត្រូវបានលាក់ដោយស្វ័យប្រវត្តិដើម្បីសុវត្ថិភាពរបស់អ្នក។')}
                </div>
              )}
            </div>
            <div className="grid grid-2">
              <div className="field-group">
                <label>{tr('Date', 'កាលបរិច្ឆេទ')}</label>
                <input type="date" defaultValue="2026-08-19" />
              </div>
              <div className="field-group">
                <label>{tr('Approx. time', 'ម៉ោងប្រហាក់ប្រហែល')}</label>
                <input type="time" defaultValue="14:30" />
              </div>
            </div>
            <div className="field-group">
              <label>{tr('Photo', 'រូបថត')}</label>
              <div className="upload-box">
                <Icon name="upload" size={26} strokeWidth={1.6} />
                <div><b>{tr('Click to upload', 'ចុចដើម្បីផ្ទុកឡើង')}</b> {tr('or drag and drop', 'ឬអូសដាក់')}</div>
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="field-group">
              <label>{tr('Building → Floor → Room', 'អគារ → ជាន់ → បន្ទប់')}</label>
              <div className="loc-breadcrumb">
                <span className="loc-pick active">ISTAD Building</span>
                <span className="loc-pick active">Floor 2</span>
                <span className="loc-pick active">Room 204</span>
                <button className="btn btn-outline btn-sm" onClick={() => toast('info', 'Location picker (demo)')}>{tr('Change', 'ប្តូរទីតាំង')}</button>
              </div>
            </div>
            <div className="field-hint" style={{ margin: '10px 0 4px' }}>
              {tr('Public users can drop a map pin, search, or type a location', 'អ្នកប្រើប្រាស់សាធារណៈអាចប្រើផែនទី ឬស្វែងរកទីតាំង')}
            </div>
            <FakeMap />
          </>
        )}

        {step === 3 && (
          <>
            <div className="field-hint" style={{ marginBottom: 10 }}>
              {tr('Choose what stays public and what stays hidden for verification', 'ជ្រើសរើសអ្វីដែលនឹងបង្ហាញជាសាធារណៈ និងអ្វីដែលនៅតែជាការសម្ងាត់')}
            </div>
            <div className="privacy-compare">
              <div className="priv-box pub">
                <div className="h">👁 {tr('Public', 'សាធារណៈ')}</div>
                "{descHasContact ? maskContactInfo(data.desc || tr('Black wallet found near Room 204', 'កាបូបលុយពណ៌ខ្មៅត្រូវបានរកឃើញនៅជិត Room 204')) : tr('Black wallet found near Room 204', 'កាបូបលុយពណ៌ខ្មៅត្រូវបានរកឃើញនៅជិត Room 204')}"
              </div>
              <div className="priv-box hid">
                <div className="h">🔒 {tr('Hidden', 'លាក់')}</div>
                "{tr('Contains a unique scratch inside the wallet', 'មានស្នាមឆូតតូចមួយនៅខាងក្នុងកាបូបលុយ')}"
              </div>
            </div>
            {descHasContact && (
              <div className="locked-note" style={{ marginTop: 12 }}>
                <Icon name="lock" size={16} />
                <span>{tr('Contact information has been hidden for your safety.', 'ព័ត៌មានទំនាក់ទំនងត្រូវបានលាក់ដើម្បីសុវត្ថិភាពរបស់អ្នក។')}</span>
              </div>
            )}
          </>
        )}

        {step === 4 && (
          <>
            <div className="review-row"><span className="k">{tr('Type', 'ប្រភេទ')}</span><span className="v">{reportType === 'lost' ? tr('Lost', 'បាត់') : tr('Found', 'រកឃើញ')}</span></div>
            <div className="review-row"><span className="k">{tr('Category', 'ប្រភេទវត្ថុ')}</span><span className="v">{data.category || 'Electronics'}</span></div>
            <div className="review-row"><span className="k">{tr('Title', 'ចំណងជើង')}</span><span className="v">{data.title || 'Black Lenovo Laptop'}</span></div>
            <div className="review-row"><span className="k">{tr('Location', 'ទីតាំង')}</span><span className="v">ISTAD Building / Floor 2 / Room 204</span></div>
            <div className="review-row"><span className="k">{tr('Privacy', 'ភាពឯកជន')}</span><span className="v">{descHasContact ? tr('Contact info auto-hidden', 'ព័ត៌មានទំនាក់ទំនងលាក់ដោយស្វ័យប្រវត្តិ') : tr('Detail hidden', 'ព័ត៌មានលម្អិតត្រូវបានលាក់')}</span></div>
            <div className="review-row"><span className="k">{tr('Expires', 'ផុតកំណត់')}</span><span className="v">{tr('30 days from posting', '៣០ ថ្ងៃគិតពីថ្ងៃប្រកាស')}</span></div>
          </>
        )}

        <div className="wizard-nav">
          <button className="btn btn-outline" style={{ visibility: step === 0 ? 'hidden' : 'visible' }} onClick={back}>
            {tr('Back', 'ថយក្រោយ')}
          </button>
          <button className="btn btn-primary" onClick={next} disabled={posting || limitReached}>
            {posting ? tr('Publishing…', 'កំពុងផ្សព្វផ្សាយ…') : step === WIZ_STEPS.length - 1 ? tr('Submit Report', 'ដាក់ស្នើរបាយការណ៍') : tr('Continue', 'បន្ត')}
          </button>
        </div>
      </div>
    </section>
  )
}
