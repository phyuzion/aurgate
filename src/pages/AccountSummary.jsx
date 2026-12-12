import { hrefFor } from '../paths'
import { useState } from 'react'
import {
  ChartNoAxesColumn,
  Check,
  CircleHelp,
  Copy,
  Ellipsis,
  ExternalLink,
  Gauge,
  Info,
  Pencil,
  Star,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { usd } from '../data'
import { Button, Empty, Modal } from '../ui'
import { Popover } from '../shell/Popover'
import { RenameAccount } from '../components/RenameAccount'
import { summaryValues } from './account/summaryValues'
import './account/summary.css'

function ValueCard({ label, value, limit, description, positive, onHelp, compact }) {
  const Icon = compact ? Info : CircleHelp
  return (
    <div className="as-card">
      <button
        type="button"
        className={'as-hint' + (compact ? ' as-inline' : '')}
        onClick={() => onHelp({ title: label, text: description })}
      >
        {label}
        <Icon size={compact ? 12 : 15} aria-hidden="true" />
      </button>
      <div>
        <strong className={positive ? 'as-up' : undefined}>{value}</strong>
        {limit && <small> / {limit}</small>}
      </div>
    </div>
  )
}
export function AccountSummary({ accounts, orders = [], actions }) {
  const { id } = useParams()
  const account = accounts.find((item) => item.id === id)
  const [menu, setMenu] = useState(false),
    [dialog, setDialog] = useState(''),
    [hint, setHint] = useState(null),
    [copied, setCopied] = useState(false)
  if (!account) return <Empty title="Account unavailable" action={<Button to="/dashboard">Home</Button>} />
  const values = summaryValues(account, orders)
  const [major, cents] = usd(values.equity).split('.')
  const stats = '/a/' + encodeURIComponent(account.id) + '/analytics'
  const update = (values) => actions.updateAccount(account.id, values)
  async function copyId() {
    try {
      await navigator.clipboard.writeText(account.id)
      setCopied(true)
    } catch {
      setDialog('copy')
    }
  }
  return (
    <section className="as-page" aria-label="Account summary">
      <header className="as-heading">
        <h1>
          <span className="as-symbol" aria-hidden="true">
            ◖◗
          </span>
          {account.name}
          {account.favorite && <Star size={13} fill="currentColor" />}
        </h1>
        <button
          className="as-options"
          type="button"
          data-popover-trigger
          aria-label="Account options"
          aria-haspopup="dialog"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          <Ellipsis size={16} />
        </button>
        {menu && (
          <Popover label="Account options" dismiss={() => setMenu(false)} className="as-popover">
            <div className="menu-list">
              <Link to={stats}>
                <ChartNoAxesColumn size={15} />
                Open stats
              </Link>
              <button
                onClick={() => {
                  update({ favorite: !account.favorite })
                  setMenu(false)
                }}
              >
                <Star size={15} />
                {account.favorite ? 'Remove from favorites' : 'Add to favorites'}
              </button>
              <button
                onClick={() => {
                  setMenu(false)
                  setDialog('rename')
                }}
              >
                <Pencil size={15} />
                Rename
              </button>
              <button
                onClick={() => {
                  setMenu(false)
                  copyId()
                }}
              >
                <Copy size={15} />
                Copy account ID
              </button>
              <Link to={'/accounts/' + encodeURIComponent(id)}>Challenge details</Link>
            </div>
          </Popover>
        )}
      </header>
      <button className="as-id" type="button" aria-label="Copy account ID" onClick={copyId}>
        ID: {account.id} {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <div className="as-balance">
        {major}
        <small>.{cents}</small>
      </div>
      <div className={'as-change ' + (values.gain < 0 ? 'as-down' : 'as-up')}>
        {values.gain < 0 ? '▼' : '▲'} {usd(Math.abs(values.gain))} ({Math.abs(values.change).toFixed(2)}%)
      </div>
      <div className="as-grid">
        <ValueCard
          label="Balance"
          value={usd(values.balance)}
          description="Settled account balance after realized profit, loss and trading fees."
          compact
          onHelp={setHint}
        />
        <ValueCard
          label="Available"
          value={usd(values.available)}
          description="Equity remaining after margin reserved by positions and open orders."
          compact
          positive
          onHelp={setHint}
        />
        <ValueCard
          label="Drawdown Used"
          value={usd(values.drawdown)}
          limit={usd(values.maxDrawdown)}
          description="Loss from the starting account balance compared with the maximum drawdown allowance."
          onHelp={setHint}
        />
        <ValueCard
          label="Daily Loss"
          value={usd(values.dailyLoss)}
          limit={values.dailyLimit === null ? 'No limit' : usd(values.dailyLimit)}
          description="Loss since the daily snapshot compared with the account’s daily allowance."
          onHelp={setHint}
        />
        <ValueCard
          label="Profit Target"
          value={usd(values.earned)}
          limit={usd(values.target)}
          description="Profit earned toward the evaluation target."
          positive
          onHelp={setHint}
        />
        <ValueCard
          label="To Target"
          value={account.target ? usd(values.remaining) : '—'}
          description="Additional profit required to reach the account’s target."
          positive
          onHelp={setHint}
        />
      </div>
      <div className="as-links">
        <Link to={stats}>
          <ChartNoAxesColumn size={15} />
          Stats
        </Link>
        <a href={hrefFor("/site/rules")}>
          Full rules <ExternalLink size={14} />
        </a>
      </div>
      <dl className="as-risk">
        <div>
          <dt>Margin Ratio</dt>
          <dd className="as-up">
            <Gauge size={17} />
            {values.marginRatio === null ? '—' : values.marginRatio.toFixed(2) + '%'}
          </dd>
        </div>
        <div>
          <dt>Unrealized PnL</dt>
          <dd>{usd(values.unrealized)}</dd>
        </div>
        <div>
          <dt>Maintenance Margin</dt>
          <dd>{values.maintenance === null ? '—' : usd(values.maintenance)}</dd>
        </div>
      </dl>
      {hint && (
        <Modal title={hint.title} onClose={() => setHint(null)}>
          <p>{hint.text}</p>
        </Modal>
      )}
      {dialog === 'rename' && <RenameAccount account={account} save={update} close={() => setDialog('')} />}
      {dialog === 'copy' && (
        <Modal title="Copy account ID" onClose={() => setDialog('')}>
          <input readOnly value={id} aria-label="Account ID" onFocus={(e) => e.target.select()} />
        </Modal>
      )}
    </section>
  )
}
