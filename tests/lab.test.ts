import assert from 'node:assert/strict'
import test from 'node:test'
import { simulateIdempotency, simulateRate } from '../src/features/lab/model.ts'

test('token bucket caps bursts and accrues fractional refill', () => {
  const burst = simulateRate({ algorithm: 'token-bucket', limit: 2, count: 4, interval: 0 })
  assert.deepEqual(burst.map(row => row.accepted), [true, true, false, false])
  const spaced = simulateRate({ algorithm: 'token-bucket', limit: 2, count: 7, interval: 100 })
  assert.equal(spaced[2].available, .4)
  assert.equal(spaced[5].accepted, true)
})

test('sliding window expires an accepted request at exactly one second', () => {
  const rows = simulateRate({ algorithm: 'sliding-window', limit: 1, count: 5, interval: 500 })
  assert.deepEqual(rows.map(row => row.accepted), [true, false, true, false, true])
})

test('invalid or unbounded requests fail before simulation', () => {
  assert.throws(() => simulateRate({ algorithm: 'token-bucket', limit: 99999, count: 7, interval: 100 }), RangeError)
  assert.throws(() => simulateRate({ algorithm: 'sliding-window', limit: 3, count: 1.5, interval: 100 }), RangeError)
  assert.throws(() => simulateIdempotency({ enabled: true, copies: NaN, timeout: true, concurrent: false }), RangeError)
})

test('concurrent duplicates and lost-response retries reuse a committed operation', () => {
  const input = { copies: 3, timeout: true, concurrent: true }
  const result = simulateIdempotency({ ...input, enabled: true })
  assert.equal(result.writes, 1)
  assert.equal(result.log.filter(line => line.includes('joined')).length, 3)
  assert.match(result.log.at(-1) ?? '', /Retry after timeout replayed/)
  assert.equal(simulateIdempotency({ ...input, enabled: false }).writes, 5)
})

test('sequential duplicates replay the completed result', () => {
  const result = simulateIdempotency({ enabled: true, copies: 2, timeout: false, concurrent: false })
  assert.equal(result.writes, 1)
  assert.equal(result.log.filter(line => line.includes('replayed')).length, 2)
})
