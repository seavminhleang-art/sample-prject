import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'
import { register, isIstadEmail } from '../../services/authService.js'

export default function Register() {
  const { tr, toast } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [accountType, setAccountType] = useState('student')
  const [busy, setBusy] = useState(false)
  const [registered, setRegistered] = useState(false)

  const verified = isIstadEmail(email)

  async function submit(e) {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      toast('error', tr('Please fill in all fields', 'សូមបំពេញគ្រប់ចន្លោះទាំងអស់'))
      return
    }
    if (password !== confirm) {
      toast('error', tr('Passwords do not match', 'ពាក្យសម្ងាត់មិនត្រូវគ្នាទេ'))
      return
    }
    setBusy(true)
    try {
      await register(email, password)
      setRegistered(true)
    } catch (err) {
      toast('error', tr('Could not create your account — try again', 'មិនអាចបង្កើតគណនីបានទេ — សូមព្យាយាមម្តងទៀត'))
    } finally {
      setBusy(false)
    }
  }

  if (registered) {
    return (
      <div className="auth-page">
        <div className="auth-card verify-badge-card">
          <div className="verify-icon" style={{ background: verified ? 'var(--green-light)' : 'var(--amber-light)' }}>
            {verified ? '✅' : '📩'}
          </div>
          <div className="auth-title">{tr('Check your email', 'ពិនិត្យអ៊ីមែលរបស់អ្នក')}</div>
          <div className="auth-sub">
            {tr('We sent a verification link to', 'យើងបានផ្ញើតំណផ្ទៀងផ្ទាត់ទៅ')} <b>{email}</b>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
            {verified ? (
              <span className="badge badge-blue"><span className="badge-dot" /> {tr('Verified ISTAD Member', 'សមាជិកបានផ្ទៀងផ្ទាត់ ISTAD')}</span>
            ) : (
              <span className="badge badge-amber">{tr('Unverified Public User', 'អ្នកប្រើសាធារណៈមិនទាន់ផ្ទៀងផ្ទាត់')}</span>
            )}
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--text-2)', marginBottom: 20 }}>
            {verified
              ? tr('Your @istad.edu.kh address was recognized automatically — you have full member access right away.', 'អាសយដ្ឋាន @istad.edu.kh របស់អ្នកត្រូវបានទទួលស្គាល់ដោយស្វ័យប្រវត្តិ — អ្នកទទួលបានសិទ្ធិសមាជិកពេញលេញភ្លាមៗ។')
              : tr('Public accounts can browse and post right away with limited trust — verify your email to unlock full features.', 'គណនីសាធារណៈអាចរុករក និងផុសបានភ្លាមៗដោយមានទំនុកចិត្តមានកម្រិត — សូមផ្ទៀងផ្ទាត់អ៊ីមែលរបស់អ្នកដើម្បីដោះសោមុខងារពេញលេញ។')}
          </p>
          <button className="btn btn-primary btn-block" onClick={() => navigate('/')}>
            {tr('Continue to Dashboard', 'បន្តទៅផ្ទាំងគ្រប់គ្រង')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-mark">AK</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>AskKh × IFoundIt</div>
            <div style={{ fontSize: 11, color: 'var(--text-2)' }}>{tr('ISTAD Community Hub', 'មជ្ឈមណ្ឌលសហគមន៍ ISTAD')}</div>
          </div>
        </div>
        <div className="auth-title">{tr('Create an account', 'បង្កើតគណនី')}</div>
        <div className="auth-sub">{tr('Use your @istad.edu.kh email to get verified member access automatically.', 'ប្រើអ៊ីមែល @istad.edu.kh របស់អ្នកដើម្បីទទួលបានសិទ្ធិសមាជិកបានផ្ទៀងផ្ទាត់ដោយស្វ័យប្រវត្តិ។')}</div>

        <form onSubmit={submit}>
          <div className="field-group">
            <label>{tr('Email', 'អ៊ីមែល')}</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@istad.edu.kh" />
            {email.trim() && (
              <div className="field-hint" style={{ marginTop: 6 }}>
                {verified
                  ? <span style={{ color: 'var(--green)', fontWeight: 600 }}>✓ {tr('ISTAD email detected — you\'ll be a Verified Member', 'បានរកឃើញអ៊ីមែល ISTAD — អ្នកនឹងក្លាយជាសមាជិកបានផ្ទៀងផ្ទាត់')}</span>
                  : <span>{tr('Non-ISTAD email — you\'ll register as an Unverified Public User', 'អ៊ីមែលមិនមែន ISTAD — អ្នកនឹងចុះឈ្មោះជាអ្នកប្រើសាធារណៈមិនទាន់ផ្ទៀងផ្ទាត់')}</span>}
              </div>
            )}
          </div>
          <div className="field-group">
            <label>{tr('Account Type', 'ប្រភេទគណនី')}</label>
            <select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
              <option value="student">{tr('Student', 'សិស្ស')}</option>
              <option value="staff">{tr('Staff', 'បុគ្គលិក')}</option>
              <option value="public">{tr('Public / Guest', 'សាធារណៈ / ភ្ញៀវ')}</option>
            </select>
          </div>
          <div className="grid grid-2">
            <div className="field-group">
              <label>{tr('Password', 'ពាក្យសម្ងាត់')}</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <div className="field-group">
              <label>{tr('Confirm Password', 'បញ្ជាក់ពាក្យសម្ងាត់')}</label>
              <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" />
            </div>
          </div>
          <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
            {busy ? tr('Creating account…', 'កំពុងបង្កើតគណនី…') : tr('Create Account', 'បង្កើតគណនី')}
          </button>
        </form>

        <div className="auth-foot">
          {tr('Already have an account?', 'មានគណនីរួចហើយមែនទេ?')} <Link className="auth-link" to="/login">{tr('Log in', 'ចូលគណនី')}</Link>
        </div>
      </div>
    </div>
  )
}
