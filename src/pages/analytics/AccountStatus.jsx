import { hrefFor } from '../../paths'
import { useEffect, useState } from 'react'
import { BookOpen } from 'lucide-react'
import { Button, Modal } from '../../ui'
import { usd } from '../../data'
import { DAY } from './statistics'

function RiskGauge({ label, value, limit, description, good }) {
  const progress = limit ? Math.min(1, Math.max(0, value / limit)) : 0
  return (
    <div className="an-status-line">
      <div>
        <b>{label}</b>
        <strong className={good ? 'positive' : ''}>
          {value.toFixed(2)}% <small>/ {limit == null ? 'No limit' : limit + '%'}</small>
        </strong>
        {description && <p>{description}</p>}
      </div>
      <span className={'an-dial' + (good ? ' good' : '')} aria-hidden="true">
        <i style={{ transform: 'rotate(' + progress * 180 + 'deg)' }} />
      </span>
    </div>
  )
}
function Snapshot({ balance }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const start = new Date(now)
  start.setUTCHours(0, 0, 0, 0)
  const seconds = Math.max(0, Math.floor((start.getTime() + DAY - now) / 1000))
  const snapshotDate = start.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
  return (
    <div className="an-status-line">
      <div>
        <b>Snapshot {snapshotDate}</b>
        <strong>{usd(balance)}</strong>
        <p>
          Resets in {Math.floor(seconds / 3600)}h {Math.floor(seconds / 60) % 60}m {seconds % 60}s
        </p>
      </div>
    </div>
  )
}
export function AccountStatus({ account, stats }) {
  const [rules, setRules] = useState(false)
  const gain = account.equity - account.size
  const pct = (amount) => (account.size ? (100 * amount) / account.size : 0)
  const snapshot = account.equity - stats.todayNet
  return (
    <section className="an-card an-status">
      <header>
        <h2>Account Status</h2>
      </header>
      <RiskGauge label="Profit Target" value={pct(Math.max(0, gain))} limit={account.target} good />
      <RiskGauge
        label="Drawdown Used"
        value={pct(Math.max(0, -gain))}
        limit={account.drawdown}
        description={'Floor: ' + usd(account.size * (1 - account.drawdown / 100))}
      />
      <RiskGauge
        label="Daily Loss Limit"
        value={pct(Math.max(0, -stats.todayNet))}
        limit={account.daily}
        description={"Today's snapshot: " + usd(snapshot)}
      />
      <Snapshot balance={snapshot} />
      <div className="an-status-line">
        <div>
          <b>Days remaining</b>
          <strong>Unlimited</strong>
        </div>
      </div>
      <footer>
        <Button onClick={() => setRules(true)}>
          <BookOpen size={14} /> Read Full Rules
        </Button>
      </footer>
      {rules && (
        <Modal title="Trading Rules" onClose={() => setRules(false)}>
          <div className="an-rules">
            {[
              ['Profit target', account.target + '%'],
              ['Max drawdown', account.drawdown + '%'],
              ['Daily loss limit', account.daily == null ? 'No limit' : account.daily + '%'],
              ['Profit split', account.split ? account.split + '%' : 'No funding'],
              ['Time limit', 'None'],
            ].map(([label, val]) => (
              <div className="an-pair" key={label}>
                <span>{label}</span>
                <strong>{val}</strong>
              </div>
            ))}
          </div>
          <a href={hrefFor("/site/rules")}>
            Full rules ↗
          </a>
        </Modal>
      )}
    </section>
  )
}
