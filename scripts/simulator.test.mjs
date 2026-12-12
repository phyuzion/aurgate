import test from 'node:test'
import assert from 'node:assert/strict'
import { demoPortfolio } from '../src/state/sample.js'
import { openOrder, updateLimit, closePosition } from '../src/state/executions.js'
import { summarize } from '../src/pages/analytics/statistics.js'

const now = Date.UTC(2026, 11, 12)
const initial = demoPortfolio(now)
const account = initial.accounts[2].id
const order = {
  account,
  id: 'practice',
  status: 'Open',
  size: 100,
  price: 100,
  side: 'Buy',
  leverage: 1,
  type: 'Limit',
}
test('sample activity reconciles with account equity', () => {
  for (const a of initial.accounts) {
    const stats = summarize(
      a,
      initial.orders.filter((o) => o.account === a.id),
      'All Time',
      now,
    )
    assert.equal(stats.lifetime.toFixed(2), (a.equity - a.size).toFixed(2))
  }
})
test('cancelling a pending limit leaves equity unchanged', () => {
  const received = openOrder(initial, order, now)
  const cancelled = updateLimit(received, order.id, 'Cancelled', now + 1)
  assert.equal(cancelled.orders[0].status, 'Cancelled')
  assert.equal(cancelled.accounts[2].equity, 5000)
})
test('a filled practice position survives reload and closes once', () => {
  const filled = openOrder(initial, { ...order, type: 'Market', status: 'Filled' }, now)
  const state = JSON.parse(JSON.stringify(filled))
  const result = closePosition(state, order.id, 110, 100, 'split', now + 1)
  assert.equal(result.orders[0].status, 'Closed')
  assert.equal(result.orders[0].pnl, 10)
  assert.equal(result.accounts[2].equity, 5009.9)
  assert.equal(closePosition(result, order.id, 110, 100, 'split', now + 2), result)
})
