import { estimatePnl, marginInUse, symbolFromPair, terminalMarkets } from '../trade/marketData'
import { summarize } from '../analytics/statistics'

export function summaryValues(account, orders) {
  const positions = orders.filter((order) => order.account === account.id)
  const open = positions.filter((order) => order.status === 'Filled')
  const unrealized = open.reduce((value, order) => {
    const mark =
      terminalMarkets.find((market) => market.symbol === symbolFromPair(order.market))?.price || order.price
    return value + estimatePnl(order, mark)
  }, 0)
  const equity = account.equity + unrealized
  const gain = equity - account.size
  const target = (account.size * account.target) / 100
  const stats = summarize(account, positions, 'All Time')
  const maintenance = open.every((order) => Number.isFinite(order.maintenanceMargin))
    ? open.reduce((sum, order) => sum + order.maintenanceMargin, 0)
    : null
  return {
    balance: account.equity,
    equity,
    gain,
    change: account.size ? (gain / account.size) * 100 : 0,
    available: Math.max(0, equity - marginInUse(positions)),
    drawdown: Math.max(0, account.size - equity),
    maxDrawdown: (account.size * account.drawdown) / 100,
    dailyLoss: Math.max(0, -(stats.todayNet + unrealized)),
    dailyLimit: Number.isFinite(account.daily) ? (account.size * account.daily) / 100 : null,
    earned: Math.max(0, gain),
    target,
    remaining: Math.max(0, target - gain),
    unrealized,
    maintenance,
    marginRatio: maintenance !== null && equity > 0 ? (maintenance / equity) * 100 : null,
  }
}
