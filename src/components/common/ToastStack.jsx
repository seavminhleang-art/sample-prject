import React from 'react'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

const ICON_BY_KIND = { success: 'checkCircle', error: 'alertCircle', info: 'infoCircle' }

export default function ToastStack() {
  const { toasts } = useApp()
  return (
    <div className="toast-wrap">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`}>
          <Icon name={ICON_BY_KIND[t.kind] || 'infoCircle'} size={16} />
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  )
}
