import { useState } from 'react'
import { usd } from '../../data'
import { pairFor } from './marketData'
import { compactUsd } from './MarketSelector'

export function MarketInfo({ market }) {
  const [stage, setStage] = useState('Funded')
  const funded = stage === 'Funded'
  const long = funded ? 61 : 46
  const total = funded ? 94 : 226
  const longNotional = market.openInterest * (funded ? 0.059 : 0.037)
  const shortNotional = market.openInterest * (funded ? 0.041 : 0.048)
  return (
    <div className="tt-market-info">
      <header>
        <b>{market.symbol}</b>
        <small>{pairFor(market)}</small>
      </header>
      <dl className="tt-lines">
        <div>
          <dt>VWAP</dt>
          <dd>{usd(market.price * 1.0004)}</dd>
        </div>
      </dl>
      <div className="tt-positioning">
        <strong>Positioning</strong>
        <div className="tt-pills">
          {['Funded', 'Eval'].map((s) => (
            <button key={s} onClick={() => setStage(s)} aria-pressed={s === stage}>
              {s}
            </button>
          ))}
        </div>
      </div>
      {[
        ['Traders', Math.round((total * long) / 100), total - Math.round((total * long) / 100), long],
        [
          'Notional',
          compactUsd(longNotional),
          compactUsd(shortNotional),
          (longNotional * 100) / (longNotional + shortNotional),
        ],
      ].map(([label, buy, sell, pct]) => (
        <div className="tt-distribution" key={label}>
          <small>{label}</small>
          <div>
            <span className="tt-up">Long {buy}</span>
            <span className="tt-down">Short {sell}</span>
          </div>
          <i style={{ '--long': pct + '%' }} />
        </div>
      ))}
    </div>
  )
}
