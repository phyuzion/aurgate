import { useState } from 'react'
import { bookLevels, tickFor, quote } from './marketData'
const views = ['Combined bids and asks', 'Side-by-side bids and asks', 'Asks only', 'Bids only']

export function Book({ market, onPrice }) {
  const [view, setView] = useState(0)
  const [multiple, setMultiple] = useState(1)
  const [inUsd, setUsd] = useState(false)
  const step = tickFor(market) * multiple
  const digits = tickFor(market) < 0.01 ? 4 : 2
  const unit = inUsd ? 'USDC' : market.symbol
  function levels(side) {
    const allRows = bookLevels(market, step, side)
    const rows = view === 0 ? allRows.slice(0, 8) : allRows
    const max = rows.at(-1).total
    const ordered = side === 'asks' && view === 0 ? rows.slice().reverse() : rows
    return (
      <div className={'tt-levels ' + side}>
        {ordered.map((row) => (
          <button
            className="tt-level"
            key={row.price}
            onClick={() => onPrice(row.price)}
            title="Use this limit price"
            style={{ '--fill': (row.total / max) * 100 + '%' }}
          >
            <span>{row.price.toFixed(digits)}</span>
            <span>{quote(row.amount * (inUsd ? row.price : 1), inUsd ? 0 : 4)}</span>
            <span>{quote(row.total * (inUsd ? row.price : 1), inUsd ? 0 : 3)}</span>
          </button>
        ))}
      </div>
    )
  }
  return (
    <>
      <div className="tt-book-tools">
        <div className="tt-view-picker">
          {views.map((title, index) => (
            <button
              key={title}
              aria-pressed={index === view}
              aria-label={title}
              title={title}
              onClick={() => setView(index)}
            >
              <i className={'book-icon type-' + index} />
            </button>
          ))}
        </div>
        <select aria-label="Grouping" value={multiple} onChange={(e) => setMultiple(Number(e.target.value))}>
          {[1, 10, 100].map((n) => (
            <option key={n} value={n}>
              {Number((n * tickFor(market)).toPrecision(4))}
            </option>
          ))}
        </select>
        <button onClick={() => setUsd(!inUsd)} aria-label={'Display unit, ' + unit}>
          {unit} ⌄
        </button>
      </div>
      <div className="tt-book-head">
        <span>Price</span>
        <span>Size ({unit})</span>
        <span>Total ({unit})</span>
      </div>
      <div className={'tt-book-body view-' + view}>
        {view !== 3 && levels('asks')}
        {view === 0 && (
          <div className="tt-spread">
            <span>Spread</span>
            <b>${(2 * step).toFixed(digits)}</b>
            <span>{((200 * step) / market.price).toFixed(3)}%</span>
          </div>
        )}
        {view !== 2 && levels('bids')}
      </div>
      <div className="tt-imbalance">
        <span>B 46%</span>
        <span>54% S</span>
      </div>
    </>
  )
}
