import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext.jsx'
import { signIn } from '../../services/authService.js'

export default function Login() {
  const { tr, toast } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      toast('error', tr('Please enter your email and password', 'សូមបញ្ចូលអ៊ីមែល និងពាក្យសម្ងាត់របស់អ្នក'))
      return
    }
    setBusy(true)
    try {
      await signIn(email, password)
      toast('success', tr('Welcome back!', 'សូមស្វាគមន៍ត្រឡប់មកវិញ!'))
      navigate('/')
    } catch (err) {
      toast('error', tr('Could not log in — check your email and password', 'មិនអាចចូលបានទេ — សូមពិនិត្យអ៊ីមែល និងពាក្យសម្ងាត់'))
    } finally {
      setBusy(false)
    }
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
        <div className="auth-title">{tr('Log in', 'ចូលគណនី')}</div>
        <div className="auth-sub">{tr('Welcome back — pick up where you left off.', 'សូមស្វាគមន៍ត្រឡប់មកវិញ — បន្តពីកន្លែងដែលអ្នកបានឈប់។')}</div>

        <form onSubmit={submit}>
          <div className="field-group">
            <label>{tr('Email', 'អ៊ីមែល')}</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@istad.edu.kh" />
          </div>
          <div className="field-group">
            <label>{tr('Password', 'ពាក្យសម្ងាត់')}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          <div className="auth-row">
            <label className="auth-check">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
              {tr('Remember me', 'ចងចាំខ្ញុំ')}
            </label>
            <span className="auth-link" style={{ cursor: 'pointer' }} onClick={() => toast('info', tr('Password reset email sent (demo)', 'អ៊ីមែលកំណត់ពាក្យសម្ងាត់ឡើងវិញត្រូវបានផ្ញើ (សាកល្បង)'))}>
              {tr('Forgot password?', 'ភ្លេចពាក្យសម្ងាត់?')}
            </span>
          </div>
          <button className="btn btn-primary btn-block" type="submit" disabled={busy}>
            {busy ? tr('Logging in…', 'កំពុងចូល…') : tr('Log In', 'ចូលគណនី')}
          </button>
        </form>

        <div className="auth-foot">
          {tr("Don't have an account?", 'មិនទាន់មានគណនីមែនទេ?')} <Link className="auth-link" to="/register">{tr('Register', 'ចុះឈ្មោះ')}</Link>
        </div>
      </div>
    </div>
  )
}
