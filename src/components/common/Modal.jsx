import React from 'react'

export default function Modal({ open, onClose, title, width, children, footer }) {
  if (!open) return null
  return (
    <div className="overlay show" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.() }}>
      <div className="modal" style={width ? { width } : undefined}>
        {title !== undefined && (
          <div className="modal-head">
            <h3>{title}</h3>
            <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
          </div>
        )}
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  )
}
