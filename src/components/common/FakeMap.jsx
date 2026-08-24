import React from 'react'
import { MAP_PINS } from '../../data/mockData.js'

/**
 * Stand-in for a real map (Google Maps / Mapbox). Swap this out for an
 * actual map SDK in production — it only exists here so the layout and
 * "location intelligence" flows have something to render against.
 */
export default function FakeMap({ height, pins = MAP_PINS }) {
  return (
    <div className="fakemap" style={height ? { height } : undefined}>
      {pins.map((p, i) => (
        <div key={i} className={`pin ${p.c}`} style={{ left: p.x, top: p.y }} />
      ))}
    </div>
  )
}
