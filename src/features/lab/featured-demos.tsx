'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Gauge, RotateCcw, X } from 'lucide-react'
import { simulateIdempotency, simulateRate, type Algorithm } from './model'

const burstSize = 12

export function FeaturedDemos() {
  const [algorithm, setAlgorithm] = useState<Algorithm>('token-bucket')
  const [limit, setLimit] = useState(5)
  const [reserved, setReserved] = useState(true)
  const traffic = simulateRate({ algorithm, limit, count: burstSize, interval: 120 })
  const accepted = traffic.filter(item => item.accepted).length
  const attempt = simulateIdempotency({ enabled: reserved, copies: 2, concurrent: true, timeout: true })

  return <section className="container section featured-demos" aria-labelledby="featured-demos-title">
    <div className="feature-heading">
      <div>
        <p className="eyebrow">Engineering lab</p>
        <h2 className="section-title" id="featured-demos-title">Featured Engineering Demos<span>.</span></h2>
      </div>
      <Link className="text-link" href="/lab">Open the full Engineering Lab</Link>
    </div>
    <div className="featured-demo-layout">
      <section className="featured-demo featured-rate" aria-labelledby="featured-rate-title">
        <div className="featured-demo-heading"><Gauge size={20} aria-hidden="true"/><h3 id="featured-rate-title">Distributed Rate Limiter</h3></div>
        <p>Try two algorithms against the same synthetic traffic.</p>
        <div className="filters" role="group" aria-label="Rate limiting algorithm">
          <button type="button" aria-pressed={algorithm === 'token-bucket'} onClick={() => setAlgorithm('token-bucket')}>Token bucket</button>
          <button type="button" aria-pressed={algorithm === 'sliding-window'} onClick={() => setAlgorithm('sliding-window')}>Sliding window</button>
        </div>
        <div className="featured-visual">
          <p className="featured-readout" role="status"><strong>{accepted}</strong> accepted · {burstSize - accepted} rejected</p>
          <ol className="request-tray" aria-label="Synthetic requests in arrival order">
            {traffic.map(({ accepted, time }, index) => <li key={time} data-accepted={accepted} title={time + ' ms · ' + (accepted ? 'Accepted' : 'Rejected')}>
              {accepted ? <Check size={15} aria-hidden="true"/> : <X size={15} aria-hidden="true"/>}
              <span className="sr-only">Request {index + 1}: {accepted ? 'Accepted' : 'Rejected'}</span>
            </li>)}
          </ol>
        </div>
        <label className="featured-range" htmlFor="featured-rate-limit"><span>Requests per second <strong>{limit}</strong></span>
          <input id="featured-rate-limit" type="range" min={1} max={12} value={limit} onChange={event => setLimit(event.target.valueAsNumber)}/>
        </label>
      </section>
      <section className="featured-demo featured-idempotency" aria-labelledby="featured-idempotency-title">
        <div className="featured-demo-heading"><RotateCcw size={20} aria-hidden="true"/><h3 id="featured-idempotency-title">Idempotency Playground</h3></div>
        <p>See what happens when concurrent requests repeat and the original response times out.</p>
        <div className="featured-visual">
          <p className="featured-readout" role="status"><strong>{attempt.writes}</strong> committed {attempt.writes === 1 ? 'write' : 'writes'}</p>
          <ol className="write-tray" aria-label="Committed writes">
            {Array.from({ length: attempt.writes }, (_, index) => <li key={index}>Write {index + 1}</li>)}
          </ol>
        </div>
        <label className="featured-toggle"><input type="checkbox" checked={reserved} onChange={event => setReserved(event.target.checked)}/> Reserve and reuse the idempotency key</label>
      </section>
    </div>
  </section>
}
