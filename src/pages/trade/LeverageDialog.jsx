import { useState } from 'react'
import { Modal } from '../../ui'

export function LeverageDialog({ market, mode, leverage, automatic, confirm, close }) {
  const [draft, setDraft] = useState(leverage)
  const [selectedMode, setMode] = useState(mode)
  const [max, setMax] = useState(Boolean(automatic))
  const limit = market.leverage
  function update(value) {
    setDraft(Math.min(limit, Math.max(1, Math.round(Number(value) || 1))))
    setMax(false)
  }
  return (
    <Modal title="Leverage" onClose={close}>
      <div className="tt-leverage">
        <div className="tt-pills">
          {['Cross', 'Isolated'].map((m) => (
            <button key={m} aria-pressed={selectedMode === m} onClick={() => setMode(m)}>
              {m}
            </button>
          ))}
        </div>
        <label>
          Leverage{' '}
          <input
            type="number"
            aria-label="Leverage multiplier"
            min={1}
            max={limit}
            value={draft}
            onChange={(e) => update(e.target.value)}
          />
          <span>×</span>
        </label>
        <input
          aria-label="Leverage"
          type="range"
          min="1"
          max={limit}
          value={draft}
          onChange={(e) => update(e.target.value)}
        />
        <div className="tt-pills">
          {[Math.max(1, Math.floor(limit / 2)), limit].map((n) => (
            <button key={n} onClick={() => update(n)}>
              {n}x
            </button>
          ))}
        </div>
        <label>
          <input
            type="checkbox"
            role="switch"
            checked={max}
            onChange={(e) => {
              setMax(e.target.checked)
              if (e.target.checked) setDraft(limit)
            }}
          />
          Use max leverage for {market.symbol}
        </label>
        <button className="tt-submit" onClick={() => confirm({ leverage: draft, mode: selectedMode, max })}>
          Confirm
        </button>
      </div>
    </Modal>
  )
}
