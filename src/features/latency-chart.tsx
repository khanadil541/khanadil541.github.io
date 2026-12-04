'use client'

import { useState } from 'react'

const ranges = [
  { label: 'Before optimization', min: 60, max: 204 },
  { label: 'After optimization', min: 5, max: 93 },
  { label: 'Complete-event fast path', min: 5, max: 7 },
]

export function LatencyChart() {
  const [fastOnly, setFastOnly] = useState(false)
  const visible = fastOnly ? ranges.slice(1) : ranges
  const scale = fastOnly ? 100 : 210
  return <div className="diagram-panel">
    <div className="filters" role="group" aria-label="Latency chart view">
      <button type="button" aria-pressed={!fastOnly} onClick={() => setFastOnly(false)}>Before and after</button>
      <button type="button" aria-pressed={fastOnly} onClick={() => setFastOnly(true)}>Zoom to optimized paths</button>
    </div>
    <p>Execution-time ranges on a 0–{scale} ms axis. The complete-event fast path makes zero database queries.</p>
    <ul>{visible.map(range => <li className="latency-row" key={range.label}>
      <div>{range.label}<br/><strong>{range.min}–{range.max} ms</strong></div>
      <div className="latency-track" aria-hidden="true"><span style={{ left: (range.min / scale * 100) + '%', width: ((range.max - range.min) / scale * 100) + '%' }}/></div>
    </li>)}</ul>
  </div>
}
