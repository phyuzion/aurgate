import { useState } from 'react'
import { ChartNoAxesCombined, Check, Copy, Ellipsis, Pencil, Star, Target } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Popover } from '../../shell/Popover'
import { Button, Modal } from '../../ui'
import { usd } from '../../data'

import { RenameAccount } from '../../components/RenameAccount'

export function ChallengeCard({ account, open, toggle, close, update, select }) {
  const [dialog, setDialog] = useState(null)
  const [copied, setCopied] = useState(false)
  const gain = account.equity - account.size
  const target = (account.size * account.target) / 100
  const active = ['Evaluation', 'Trial', 'Funded'].includes(account.stage)
  const allocation = account.size / 1000 + 'K'
  const stage =
    account.stage === 'Evaluation' || account.stage === 'Trial' ? 'EVAL' : account.stage.toUpperCase()
  const encoded = encodeURIComponent(account.id)
  const detailsPath = '/accounts/' + encoded
  const returnPct = account.size ? (gain / account.size) * 100 : 0

  const performance = (returnPct > 0.0049 ? '+' : '') + Number(returnPct.toFixed(2)) + '%'

  async function copyAccountId() {
    try {
      await navigator.clipboard.writeText(account.id)
      setCopied(true)
      close()
    } catch {
      close()
      setDialog('copy')
    }
  }

  return (
    <article className={'dash-card' + (open ? ' dash-open' : '')}>
      <Link
        to={active ? '/trade?account=' + encoded : detailsPath}
        onClick={() => select(account.id)}
        className="dash-card-body"
      >
        <span className="dash-kind">
          <i className="dash-mark" aria-hidden="true" />
          <span className="dash-allocation">{allocation}</span>
          <em>
            <Target size={12} />
            {stage}
          </em>
          {account.favorite && <Star size={11} fill="currentColor" aria-label="Favorite" />}
        </span>
        <strong className="dash-name">{account.name}</strong>
        <div className="dash-mobile-line">
          <b>{allocation}</b>
          <span>{performance}</span>
        </div>
        <span className="dash-values">
          <b>{usd(account.equity)}</b>
          <small className={gain < 0 ? 'negative' : gain > 0 ? 'positive' : ''}>{performance}</small>
        </span>
        {target > 0 && (
          <div className="dash-goal">
            <div>
              <span>Target</span>
              <span>
                {usd(Math.max(0, gain), 0)} / {usd(target, 0)}
              </span>
            </div>
            <progress
              aria-label={account.name + ' profit target'}
              max={target}
              value={Math.max(0, Math.min(gain, target))}
            />
          </div>
        )}
      </Link>
      <button
        type="button"
        className="dash-card-menu-trigger"
        aria-label={'Options for ' + account.name}
        data-popover-trigger
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setCopied(false)
          toggle()
        }}
      >
        <Ellipsis size={17} />
      </button>
      {open && (
        <Popover label={account.name + ' options'} dismiss={close} className="dash-card-menu">
          <div className="menu-list">
            <Link
              to={'/a/' + encoded + '/analytics'}
              onClick={() => {
                select(account.id)
                close()
              }}
            >
              <ChartNoAxesCombined size={15} /> Open stats
            </Link>
            <button
              onClick={() => {
                update({ favorite: !account.favorite })
                close()
              }}
            >
              <Star size={15} />
              {account.favorite ? 'Remove from favorites' : 'Add to favorites'}
            </button>
            <button
              onClick={() => {
                close()
                setDialog('rename')
              }}
            >
              <Pencil size={15} /> Rename
            </button>
            <button onClick={copyAccountId}>
              <Copy size={15} /> Copy account ID
            </button>
            <Link to={detailsPath} onClick={close}>
              Challenge details
            </Link>
          </div>
        </Popover>
      )}
      {copied && (
        <small className="dash-copied" role="status">
          <Check size={12} /> Copied
        </small>
      )}
      {dialog === 'rename' && (
        <RenameAccount account={account} save={update} close={() => setDialog(null)} />
      )}
      {dialog === 'copy' && (
        <Modal title="Copy account ID" onClose={() => setDialog(null)}>
          <input
            autoFocus
            readOnly
            value={account.id}
            aria-label="Account ID"
            onFocus={(e) => e.target.select()}
          />
          <Button onClick={() => setDialog(null)}>Done</Button>
        </Modal>
      )}
    </article>
  )
}
