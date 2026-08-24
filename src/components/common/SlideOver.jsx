import React from 'react'

export default function SlideOver({ open, onClose, title, children }) {
  return (
    <div className={`slideover-wrap ${open ? 'show' : ''}`}>
      <div className="slide-bg" onClick={onClose} />
      <div className="slideover">
        <div className="slide-head">
          <h3>{title}</h3>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="slide-body">{children}</div>
      </div>
    </div>
  )
}
