import { Curve, equityHistory } from '../../components/Charts'
import { Banknote, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { usd } from '../../data'
import { AccountPicker } from './AccountPicker'

export function BalanceOverview({ accounts, orders, selected, verified, selectAccount, menu, setMenu }) {
  const active = selected
    ? [selected]
    : accounts.filter((account) => !['Completed', 'Passed', 'Failed'].includes(account.stage))
  const ids = new Set(active.map((account) => account.id))
  const equity = active.reduce((total, account) => total + account.equity, 0)
  const profit = active
    .filter((account) => account.stage === 'Funded')
    .reduce(
      (total, account) => total + (Math.max(0, account.equity - account.size) * account.split) / 100,
      0,
    )
  const cutoff = Date.now() - 86400000
  const daily = orders
    .filter((order) => ids.has(order.account))
    .reduce((sum, order) => {
      const openingCost = (order.filledAt || order.createdAt) > cutoff ? order.entryFee || 0 : 0
      const realized = order.closedAt > cutoff ? (order.pnl || 0) - (order.exitFee || 0) : 0
      return sum + realized - openingCost
    }, 0)
  const [whole, fraction] = usd(equity).split('.')
  return (
    <section
      className={'balance-area' + (accounts.length ? ' dash-populated' : '')}
      aria-label="Account balance"
    >
      {accounts.length > 0 && (
        <AccountPicker
          accounts={accounts}
          selected={selected}
          select={selectAccount}
          open={menu === 'picker'}
          toggle={() => setMenu(menu === 'picker' ? null : 'picker')}
          close={() => setMenu(null)}
        />
      )}
      <h1>
        {whole}
        <small>.{fraction}</small>
      </h1>
      <p>
        {usd(daily, daily ? 2 : 0)} <span>24h</span>
      </p>
      {accounts.length > 0 && (
        <div className="dash-equity-slot">
          <Curve
            values={equityHistory(
              orders.filter((o) => ids.has(o.account)),
              equity,
            )}
            label="Simulated equity history"
          />
        </div>
      )}
      <div className="home-actions">
        <Link to={selected ? '/trade?account=' + encodeURIComponent(selected.id) : '/trade'}>Trade</Link>
        <Link to="/challenges">Buy Challenge</Link>
      </div>
      <div className="withdrawal-line">
        <span>
          <Banknote size={16} />
          <span className="desktop-caption">Available profits for withdrawal:</span>
          <span className="mobile-caption">Withdrawable:</span> <b>{usd(profit, profit ? 2 : 0)}</b>
        </span>
        <Link to={verified ? '/settings/payouts' : '/settings/security'}>
          {verified ? 'Payouts' : 'Demo verification'} <ChevronRight size={15} />
        </Link>
      </div>
    </section>
  )
}
