'use client'

import { useState, type FormEvent } from 'react'
import { copyBounds, rateBounds, simulateIdempotency, simulateRate, type Algorithm } from './model'

const initialRate = { algorithm: 'token-bucket' as const, limit: 5, count: 12, interval: 100 }
const initialIdempotency = { enabled: true, copies: 2, timeout: true, concurrent: true }

export default function Demos() {
  const [rate, setRate] = useState({ config: initialRate as Parameters<typeof simulateRate>[0], rows: simulateRate(initialRate) })
  const [request, setRequest] = useState({ config: initialIdempotency, result: simulateIdempotency(initialIdempotency) })
  const [rateError, setRateError] = useState('')
  const [requestError, setRequestError] = useState('')

  function runRate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const config = { algorithm: String(form.get('algorithm')) as Algorithm, limit: Number(form.get('limit')), count: Number(form.get('count')), interval: Number(form.get('interval')) }
    try { setRate({ config, rows: simulateRate(config) }); setRateError('') }
    catch (error) { setRateError(error instanceof Error ? error.message : 'Simulation failed.') }
  }

  function runIdempotency(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const config = { enabled: form.has('enabled'), copies: Number(form.get('copies')), timeout: form.has('timeout'), concurrent: form.has('concurrent') }
    try { setRequest({ config, result: simulateIdempotency(config) }); setRequestError('') }
    catch (error) { setRequestError(error instanceof Error ? error.message : 'Simulation failed.') }
  }

  const accepted = rate.rows.filter(row => row.accepted).length
  return <div className="demo-grid">
    <section className="demo" aria-labelledby="rate-title">
      <h2 id="rate-title">Distributed Rate Limiter</h2>
      <p>Synthetic requests share a one-second rate budget. The token bucket refills continuously. The sliding window counts accepted requests over the preceding second.</p>
      <form onSubmit={runRate}>
        <label>Algorithm<select name="algorithm" defaultValue={initialRate.algorithm}><option value="token-bucket">Token bucket</option><option value="sliding-window">Sliding window</option></select></label>
        <label>Requests per second<input name="limit" type="number" min={rateBounds.limit[0]} max={rateBounds.limit[1]} defaultValue={initialRate.limit} required/></label>
        <label>Number of requests<input name="count" type="number" min={rateBounds.count[0]} max={rateBounds.count[1]} defaultValue={initialRate.count} required/></label>
        <label>Interval between requests (ms)<input name="interval" type="number" min={rateBounds.interval[0]} max={rateBounds.interval[1]} defaultValue={initialRate.interval} required/></label>
        <button className="button primary" type="submit">Simulate traffic</button>
      </form>
      {rateError && <p role="alert">{rateError}</p>}
      <div className="demo-output">
        <p role="status">{accepted} accepted · {rate.rows.length - accepted} rejected</p>
        <ol tabIndex={0} aria-label="Request timeline">{rate.rows.map((row, index) => <li key={index}>
          {row.time} ms · {row.accepted ? 'Accepted' : 'Rejected'} · {row.available.toFixed(2)} capacity remaining
          <meter className="timeline-meter" value={row.available} min={0} max={rate.config.limit} aria-label="Remaining capacity"/>
        </li>)}</ol>
      </div>
    </section>
    <section className="demo" aria-labelledby="idempotency-title">
      <h2 id="idempotency-title">Idempotency Playground</h2>
      <p>Send repeated synthetic requests with one idempotency key. Compare the number of writes when duplicates arrive during processing or retry after a lost response.</p>
      <form onSubmit={runIdempotency}>
        <label>Duplicate requests<input name="copies" type="number" min={copyBounds[0]} max={copyBounds[1]} defaultValue={initialIdempotency.copies} required/></label>
        <label className="checkbox"><input name="enabled" type="checkbox" defaultChecked/> Reserve and reuse the idempotency key</label>
        <label className="checkbox"><input name="concurrent" type="checkbox" defaultChecked/> Send duplicates concurrently</label>
        <label className="checkbox"><input name="timeout" type="checkbox" defaultChecked/> Simulate a lost response and retry</label>
        <button className="button primary" type="submit">Simulate requests</button>
      </form>
      {requestError && <p role="alert">{requestError}</p>}
      <div className="demo-output">
        <p role="status">{request.result.writes} committed {request.result.writes === 1 ? 'write' : 'writes'} · {request.config.enabled ? 'Key reservation enabled' : 'Key reservation disabled'}</p>
        <ol tabIndex={0} aria-label="Operation timeline">{request.result.log.map((line, index) => <li key={index}>{line}</li>)}</ol>
      </div>
    </section>
  </div>
}
