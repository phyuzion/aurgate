import { Link } from 'react-router-dom'
import { TrendingUp, Target } from 'lucide-react'
import { usd } from '../../data'
import { marginInUse } from './marketData'
import { RiskAmounts } from './RiskAmounts'

export function AccountStrip({ accounts, account, orders, choose, preferences, risk }) {
  const stage = account.stage === 'Funded' ? 'FUNDED' : 'EVAL'
  return (
    <div className="tt-account-strip">
      <label title="Switch account">
        <Target size={13} />
        <span>{stage}</span>
        <b>{account.size / 1000}K</b>
        <small>#{account.id.slice(-4)}</small>
        <select aria-label="Switch account" value={account.id} onChange={(e) => choose(e.target.value)}>
          {accounts.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name} · {a.id}
            </option>
          ))}
        </select>
      </label>
      <div>
        <small>Balance</small>
        <strong>{usd(account.equity)}</strong>
      </div>
      <div>
        <small>Available</small>
        <strong className="tt-up">{usd(Math.max(0, account.equity - marginInUse(orders)))}</strong>
      </div>
      {risk.items
        .filter((i) => preferences[i.key] !== false)
        .map((i) => (
          <div key={i.key}>
            <small>{i.title}</small>
            <progress
              max={Math.max(i.limit || 0, 1)}
              value={Math.min(i.amount, i.limit || 0)}
              aria-label={i.title}
            />
            <RiskAmounts item={i} hidePnl={preferences.hidePnl} />
          </div>
        ))}
      <Link to={'/a/' + account.id + '/analytics'}>
        <TrendingUp size={13} />
        Stats
      </Link>
    </div>
  )
}
