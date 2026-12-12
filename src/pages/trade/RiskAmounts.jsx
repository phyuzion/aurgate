import { usd } from '../../data'
import { summarize } from '../analytics/statistics'

export function riskAmounts(account, orders) {
  if (!account) return { today: 0, items: [] }
  const today = summarize(account, orders, 'All Time').todayNet
  const gain = account.equity - account.size
  return {
    today,
    items: [
      {
        key: 'showPass',
        title: 'Profit Target',
        amount: Math.max(0, gain),
        limit: (account.size * account.target) / 100,
      },
      {
        key: 'showMaxDd',
        title: 'Drawdown Used',
        amount: Math.max(0, -gain),
        limit: (account.size * account.drawdown) / 100,
      },
      {
        key: 'showDailyDd',
        title: 'Daily Loss',
        amount: Math.max(0, -today),
        limit: (account.size * account.daily) / 100,
      },
    ],
  }
}

export function RiskAmounts({ item, hidePnl }) {
  return (
    <span className="tt-value-pair">
      <b className={item.key === 'showPass' ? 'tt-up' : ''}>{hidePnl ? '••••' : usd(item.amount)}</b>
      {item.limit > 0 && <small> / {usd(item.limit)}</small>}
    </span>
  )
}
