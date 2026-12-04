export type Algorithm = 'token-bucket' | 'sliding-window'
export type RateInput = { algorithm: Algorithm; limit: number; count: number; interval: number }
export const rateBounds = { limit: [1, 20], count: [1, 60], interval: [0, 2000] } as const

function within(value: number, [min, max]: readonly [number, number]) {
  return Number.isInteger(value) && value >= min && value <= max
}

export function simulateRate({ algorithm, limit, count, interval }: RateInput) {
  if (!['token-bucket', 'sliding-window'].includes(algorithm) ||
      !within(limit, rateBounds.limit) || !within(count, rateBounds.count) || !within(interval, rateBounds.interval)) {
    throw new RangeError('Choose request settings within the displayed ranges.')
  }

  // Each token is 1,000 units. Integer arithmetic avoids fractional boundary drift.
  let balance = limit * 1000
  let window: number[] = []
  return Array.from({ length: count }, (_, index) => {
    const time = index * interval
    let accepted: boolean
    if (algorithm === 'token-bucket') {
      if (index > 0) balance = Math.min(limit * 1000, balance + interval * limit)
      accepted = balance >= 1000
      if (accepted) balance -= 1000
    } else {
      window = window.filter(timestamp => timestamp > time - 1000)
      accepted = window.length < limit
      if (accepted) window.push(time)
    }
    return { time, accepted, available: algorithm === 'token-bucket' ? balance / 1000 : limit - window.length }
  })
}

export type IdempotencyInput = { enabled: boolean; copies: number; timeout: boolean; concurrent: boolean }
export const copyBounds = [1, 12] as const

export function simulateIdempotency({ enabled, copies, timeout, concurrent }: IdempotencyInput) {
  if (!within(copies, copyBounds)) throw new RangeError('Choose 1 to 12 duplicate requests.')
  let writes = 0
  let record: { status: 'pending' | 'complete'; operation: number } | undefined
  const log: string[] = []

  function complete(operation: number, initial = false) {
    writes++
    if (enabled) record = { status: 'complete', operation }
    log.push(initial && timeout
      ? `Operation ${operation} committed. The client timed out before receiving its response.`
      : `Operation ${operation} committed. The client received its response.`)
  }

  if (enabled) record = { status: 'pending', operation: 1 }
  log.push('Original request started with key order-demo.')
  if (!concurrent) complete(1, true)
  for (let index = 0; index < copies; index++) {
    const request = index + 1
    if (record?.status === 'pending') log.push(`Duplicate ${request} joined pending operation ${record.operation}.`)
    else if (record?.status === 'complete') log.push(`Duplicate ${request} replayed operation ${record.operation}.`)
    else {
      log.push(`Duplicate ${request} started a separate operation.`)
      if (!concurrent) complete(request + 1)
    }
  }
  if (concurrent) {
    complete(1, true)
    if (enabled) log.push('Waiting duplicates received the original result.')
    else for (let index = 0; index < copies; index++) complete(index + 2)
  }
  if (timeout) {
    if (record) log.push(`Retry after timeout replayed operation ${record.operation}.`)
    else { log.push('Retry after timeout started a separate operation.'); complete(copies + 2) }
  }
  return { writes, log }
}
