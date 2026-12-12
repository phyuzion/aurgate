import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { Curve } from '../../components/Charts'
import { Modal, Segments } from '../../ui'
import { usd } from '../../data'
import { MetricGrid } from './MetricGrid'
import { AccountStatus } from './AccountStatus'
import { netOf } from './statistics'

export const ratio = (value) => (Number.isFinite(value) ? value.toFixed(2) : '—')
const amount = (value) => (value > 0 ? '+' : '') + usd(value)
function WinRate({ stats }) {
  const wins = stats.closed.filter((t) => netOf(t) > 0).length,
    losses = stats.closed.filter((t) => netOf(t) < 0).length
  return (
    <span className="an-win-value">
      {stats.winRate == null ? '—' : stats.winRate.toFixed(2) + '%'}
      <span className="an-win-gauge" aria-label={wins + ' wins and ' + losses + ' losses'}>
        <i style={{ '--angle': (stats.winRate || 0) * 1.8 + 'deg' }} />
        <small>
          {wins} <em>{losses}</em>
        </small>
      </span>
    </span>
  )
}
export function Overview({ account, stats }) {
  const [chart, setChart] = useState('Equity'),
    [time, setTime] = useState('30D'),
    [btc, setBtc] = useState(false),
    [share, setShare] = useState('')
  const money = (n) => <span className={n > 0 ? 'positive' : n < 0 ? 'negative' : ''}>{amount(n)}</span>
  const shareButton = (label) => (
    <button
      type="button"
      className="an-share"
      aria-label={'Share ' + label}
      onClick={() => setShare(label)}
    >
      <ExternalLink size={15} />
    </button>
  )
  const since = Date.now() - (time === '24H' ? 1 : parseInt(time)) * 86400000
  const history = [account.equity]
  for (const { time, amount } of [...stats.events].reverse()) {
    if (time >= since) history.push(history.at(-1) - amount)
  }
  history.reverse()
  let peak = history[0]
  const series =
    chart === 'Equity'
      ? history
      : history.map((v) => {
          peak = Math.max(peak, v)
          return v - peak
        })
  const shareValue = share === '24H Net P&L' ? stats.last24 : stats.lifetime
  return (
    <>
      <MetricGrid
        items={[
          [
            '24H Net P&L',
            money(stats.last24),
            (stats.last24 < 0 ? '▼ ' : '▲ ') +
              (account.size ? Math.abs((stats.last24 / account.size) * 100) : 0).toFixed(2) +
              '%',
            shareButton('24H Net P&L'),
          ],
          ['Lifetime P&L', money(stats.lifetime), account.name, shareButton('Lifetime P&L')],
          ['Equity', usd(account.equity)],
          [
            'Win Rate',
            <WinRate stats={stats} />,
            'out of ' + stats.closed.length + (stats.closed.length === 1 ? ' trade' : ' trades'),
          ],
          [
            'Profit Factor',
            ratio(stats.factor),
            !Number.isFinite(stats.factor) ? 'Needs more trades' : '',
          ],
          [
            'Sharpe Ratio',
            ratio(stats.sharpe),
            !Number.isFinite(stats.sharpe) ? 'Needs more trades' : '',
          ],
        ]}
      />
      <div className="an-overview">
        <section className="an-card an-equity">
          <header>
            <Segments label="Chart" items={['Equity', 'Drawdown']} value={chart} onChange={setChart} />
            <Segments
              label="Chart timeframe"
              items={['24H', '7D', '30D']}
              value={time}
              onChange={setTime}
            />
          </header>
          <div className="ag-history">
            <Curve key={chart + time} values={series} label={chart + ' ' + time} comparison={btc} />
          </div>
          <footer className="an-legend">
            <span>{chart}</span>
            <button aria-pressed={btc} onClick={() => setBtc(!btc)}>
              vs BTC
            </button>
            <span>Max Drawdown {account.drawdown}%</span>
            <span>Daily Loss {account.daily == null ? '—' : account.daily + '%'}</span>
          </footer>
        </section>
        <AccountStatus account={account} stats={stats} />
      </div>
      {share && (
        <Modal title={share} onClose={() => setShare('')}>
          <p>
            {account.name} · {amount(shareValue)}
          </p>
          <label>
            Share text
            <input
              readOnly
              aria-label="Share text"
              value={account.name + ' · ' + share + ' ' + amount(shareValue)}
              onFocus={(event) => event.target.select()}
            />
          </label>
        </Modal>
      )}
    </>
  )
}
