import { useState } from 'react'
import { ChevronLeft, Download } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { Button, Segments } from '../ui'
import { OrderTable, TradeTable } from './analytics/TradeTables'
import { Overview } from './analytics/Overview'
import { Performance } from './analytics/Performance'
import { exportAnalytics } from './analytics/exportAnalytics'
import { orderHistory } from './analytics/orderHistory'
import { periods, summarize, withinPeriod } from './analytics/statistics'
import './analytics/analytics.css'

const tabs = ['Analytics', 'Trades', 'Orders']
export function Analytics({ accounts, orders }) {
  const { id, tab = 'analytics' } = useParams()
  const [panel, setPanel] = useState('Overview')
  const [range, setRange] = useState('All Time')
  const account = id ? accounts.find((a) => a.id === id) : accounts[0]
  if (!account)
    return (
      <div className="an-empty">
        <p>{accounts.length ? 'Account unavailable.' : "You don't have any accounts yet."}</p>
        <Button tone="primary" to={accounts.length ? '/analytics' : '/challenges'}>
          {accounts.length ? 'View accounts' : 'Buy a challenge'}
        </Button>
      </div>
    )
  if (!tabs.some((label) => label.toLowerCase() === tab))
    return <Navigate replace to={'/a/' + account.id + '/analytics'} />
  const all = orders.filter((o) => o.account === account.id)
  const now = Date.now()
  const records = tab === 'orders' ? orderHistory(all) : all
  const filtered = records.filter((o) =>
    withinPeriod(tab === 'trades' && o.closedAt ? o.closedAt : o.createdAt, range, now),
  )
  const stats = summarize(account, all, range, now)
  const href = (name) => '/a/' + account.id + '/' + name.toLowerCase()
  return (
    <div className="an-page">
      <Link to={'/a/' + encodeURIComponent(account.id)} className="an-back">
        <ChevronLeft size={16} /> Back to the account
      </Link>
      <header className="an-tabs">
        <nav aria-label="Account analytics">
          {tabs.map((label) => (
            <Link
              key={label}
              aria-current={label.toLowerCase() === tab ? 'page' : undefined}
              to={href(label)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>
      <div className="an-toolbar">
        {tab === 'analytics' && (
          <Segments label="Analysis" items={['Overview', 'Performance']} value={panel} onChange={setPanel} />
        )}
        <div className="an-actions">
          <Segments label="Date range" items={periods} value={range} onChange={setRange} />
          <Button onClick={() => exportAnalytics(account, filtered, tab)}>
            <Download size={14} /> Export Data
          </Button>
        </div>
      </div>
      {tab === 'analytics' &&
        (panel === 'Overview' ? (
          <Overview key={account.id} account={account} stats={stats} />
        ) : (
          <Performance stats={stats} />
        ))}
      {tab === 'trades' && <TradeTable key={account.id} orders={filtered} />}
      {tab === 'orders' && <OrderTable key={account.id} orders={filtered} />}
    </div>
  )
}
