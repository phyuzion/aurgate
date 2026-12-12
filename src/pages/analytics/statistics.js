export const DAY = 86400000
export const periods = ['Last 7 days', 'Last 30 days', 'All Time']
export const total = (values) => values.reduce((result, value) => result + value, 0)
export const mean = (values) => (values.length ? total(values) / values.length : null)
export const timestamp = (value) => {
  if (value == null || value === '') return null
  const parsed = new Date(value).getTime()
  return Number.isFinite(parsed) ? parsed : null
}
export function dateLabel(value) {
  const time = timestamp(value)
  return time === null
    ? '—'
    : new Date(time).toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
}
export const assetOf = (order) => order.market?.split(/[-/]/)[0] || '—'
export const entryTime = (order) => timestamp(order.filledAt || order.createdAt)
export const exitTime = (order) => timestamp(order.closedAt)
export const feesOf = (order) => (Number(order.entryFee) || 0) + (Number(order.exitFee) || 0)
export const netOf = (order) => (Number(order.pnl) || 0) + (Number(order.funding) || 0) - feesOf(order)
export function withinPeriod(value, period, now) {
  if (period === 'All Time') return true
  const time = timestamp(value)
  return time !== null && time <= now && time >= now - (period === 'Last 7 days' ? 7 : 30) * DAY
}
export function duration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '—'
  if (ms >= DAY) return (ms / DAY).toFixed(1) + 'd'
  if (ms >= 3600000) return (ms / 3600000).toFixed(1) + 'h'
  if (ms >= 60000) return Math.round(ms / 60000) + 'm'
  return Math.round(ms / 1000) + 's'
}
function summarizeStreak(results) {
  let currentWins = 0,
    currentLosses = 0,
    best = 0,
    worst = 0
  for (const value of results) {
    currentWins = value > 0 ? currentWins + 1 : 0
    currentLosses = value < 0 ? currentLosses + 1 : 0
    best = Math.max(best, currentWins)
    worst = Math.max(worst, currentLosses)
  }
  return { best, worst, current: currentWins - currentLosses }
}
function ledgerEvents(orders) {
  const events = []
  for (const order of orders.filter((o) => o.status === 'Filled' || o.status === 'Closed')) {
    if (order.entryFee) events.push({ time: entryTime(order), amount: -Number(order.entryFee) })
    if (order.status === 'Closed')
      events.push({
        time: exitTime(order),
        amount: (Number(order.pnl) || 0) + (Number(order.funding) || 0) - (Number(order.exitFee) || 0),
      })
  }
  return events.sort((a, b) => (a.time || 0) - (b.time || 0))
}
export function summarize(account, orders, period, now = Date.now()) {
  const allEvents = ledgerEvents(orders)
  const events = allEvents.filter((e) => withinPeriod(e.time, period, now))
  const closed = orders
    .filter((o) => o.status === 'Closed' && withinPeriod(o.closedAt, period, now))
    .sort((a, b) => (exitTime(a) || 0) - (exitTime(b) || 0))
  const results = closed.map(netOf)
  const wins = results.filter((n) => n > 0),
    losses = results.filter((n) => n < 0)
  const byDay = new Map(),
    byAsset = new Map(),
    weekday = Array(7).fill(0)
  const holds = []
  for (const event of events) {
    if (event.time === null) continue
    const date = new Date(event.time)
    const day = date.toISOString().slice(0, 10)
    byDay.set(day, (byDay.get(day) || 0) + event.amount)
    weekday[date.getUTCDay()] += event.amount
  }
  for (const order of closed) {
    const asset = assetOf(order)
    byAsset.set(asset, (byAsset.get(asset) || 0) + netOf(order))
    const open = entryTime(order),
      close = exitTime(order)
    if (open !== null && close !== null && close >= open) holds.push(close - open)
  }
  const pnl = total(events.map((e) => e.amount))
  const today = new Date(now)
  today.setUTCHours(0, 0, 0, 0)
  const todayNet = total(
    allEvents.filter((e) => e.time !== null && e.time >= today.getTime()).map((e) => e.amount),
  )
  const last24 = total(
    allEvents.filter((e) => e.time !== null && e.time >= now - DAY && e.time <= now).map((e) => e.amount),
  )
  const prior = allEvents.filter(
    (e) => !withinPeriod(e.time, period, now) && e.time !== null && e.time <= now,
  )
  let balance = account.size + total(prior.map((e) => e.amount)),
    peak = balance,
    maxDd = 0
  const dailyReturns = []
  for (const [, daily] of byDay) {
    dailyReturns.push(balance > 0 ? daily / balance : 0)
    balance += daily
    peak = Math.max(peak, balance)
    if (peak > 0) maxDd = Math.max(maxDd, (peak - balance) / peak)
  }
  const avg = mean(dailyReturns) ?? 0
  const deviation =
    dailyReturns.length > 1
      ? Math.sqrt(total(dailyReturns.map((v) => (v - avg) ** 2)) / (dailyReturns.length - 1))
      : 0
  const downside =
    dailyReturns.length > 1
      ? Math.sqrt(total(dailyReturns.map((v) => Math.min(0, v) ** 2)) / dailyReturns.length)
      : 0
  const days = [...byDay.keys()]
  const annualized =
    days.length >= 2 && balance > 0
      ? (balance / (account.size + total(prior.map((e) => e.amount)))) **
          (365 / Math.max(1, (Date.parse(days.at(-1)) - Date.parse(days[0])) / DAY + 1)) -
        1
      : null
  const entryFees = total(
    orders
      .filter((o) => ['Closed', 'Filled'].includes(o.status) && withinPeriod(entryTime(o), period, now))
      .map((o) => Number(o.entryFee) || 0),
  )
  const exitFees = total(closed.map((o) => Number(o.exitFee) || 0))
  return {
    closed,
    events,
    avgWin: mean(wins),
    avgLoss: mean(losses),
    best: results.length ? Math.max(...results) : null,
    worst: results.length ? Math.min(...results) : null,
    winRate: closed.length ? (100 * wins.length) / closed.length : null,
    factor: losses.length ? total(wins) / Math.abs(total(losses)) : wins.length ? Infinity : null,
    sharpe: deviation ? (Math.sqrt(365) * avg) / deviation : null,
    sortino: downside ? (Math.sqrt(365) * avg) / downside : null,
    calmar: maxDd && Number.isFinite(annualized) ? annualized / maxDd : null,
    gross: total(closed.map((o) => Number(o.pnl) || 0)),
    pnl,
    last24,
    todayNet,
    lifetime: total(allEvents.map((e) => e.amount)),
    entryFees,
    exitFees,
    slippage: total(closed.map((o) => Number(o.slippageCost) || 0)),
    byDay,
    byAsset,
    weekday,
    holds,
    streak: summarizeStreak(results),
  }
}
