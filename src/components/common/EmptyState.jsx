import React from 'react'
import Icon from '../icons/Icon.jsx'
import { useApp } from '../../context/AppContext.jsx'

export function EmptyState({ icon = 'search', title, subtitle, span = false }) {
  const { tr } = useApp()
  return (
    <div className="empty" style={span ? { gridColumn: '1 / -1' } : undefined}>
      <Icon name={icon} size={44} strokeWidth={1.5} />
      <b>{title ?? tr('No items found', 'រកមិនឃើញលទ្ធផលទេ')}</b>
      <span>{subtitle ?? tr('Try adjusting your search or filters', 'សាកល្បងកែពាក្យស្វែងរក ឬតម្រង')}</span>
    </div>
  )
}

export function SkeletonCards({ count = 4 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div className="skel skel-card" key={i} />
      ))}
    </>
  )
}
