import { usd } from '../../data'
import { estimatePnl, symbolFromPair, terminalMarkets } from './marketData'
import { RiskAmounts } from './RiskAmounts'

export function AccountRisk({ account, orders, preferences, used, risk }) {
  const unrealized = orders
    .filter((o) => o.status === 'Filled')
    .reduce((total, order) => {
      const mark =
        terminalMarkets.find((m) => m.symbol === symbolFromPair(order.market))?.price ?? order.price
      return total + estimatePnl(order, mark)
    }, 0)
  const low = account ? account.size * (1 - account.drawdown / 100) : 0
  const high = account ? account.size * (1 + account.target / 100) : 0
  const marker = high > low ? Math.min(100, Math.max(0, ((account.equity - low) / (high - low)) * 100)) : 0
  const items = account
    ? risk.items
    : [
        { key: 'showPass', title: 'Profit Target' },
        { key: 'showDailyDd', title: 'Daily Loss' },
        { key: 'showMaxDd', title: 'Drawdown Used' },
      ]
  const percentage = account?.equity ? (used / account.equity) * 100 : 0
  return (
    <div className="tt-account-foot">
      <div className="tt-account-value">
        <span>
          Account Value<strong>{account ? usd(account.equity) : 'N/A'}</strong>
        </span>
        <span>
          Today
          <strong className={risk.today < 0 ? 'tt-down' : 'tt-up'}>
            {account ? (preferences.hidePnl ? '••••' : (risk.today >= 0 ? '+' : '') + usd(risk.today)) : '—'}
          </strong>
        </span>
      </div>
      {account && (
        <div className="tt-risk-track">
          <i style={{ '--mark': marker + '%' }} />
          <div>
            {[
              ['Max Loss', low],
              ['Start', account.size],
              ['Target', high],
            ].map(([k, v]) => (
              <span key={k}>
                {k}
                <strong>{usd(v, 0)}</strong>
              </span>
            ))}
          </div>
        </div>
      )}
      <dl className="tt-lines">
        {items
          .filter((i) => preferences[i.key] !== false)
          .map((i) => (
            <div key={i.key}>
              <dt>{i.title}</dt>
              <dd>{account ? <RiskAmounts item={i} hidePnl={preferences.hidePnl} /> : 'N/A'}</dd>
            </div>
          ))}
        <div>
          <dt>Unrealized PnL</dt>
          <dd>{account ? (preferences.hidePnl ? '••••' : usd(unrealized)) : 'N/A'}</dd>
        </div>
        <div>
          <dt>Margin Ratio</dt>
          <dd className="tt-up">{account ? percentage.toFixed(2) + '%' : 'N/A'}</dd>
        </div>
      </dl>
    </div>
  )
}
