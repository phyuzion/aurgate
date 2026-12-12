import { ChevronDown, Info } from 'lucide-react'
import { Modal } from '../../ui'
import { usd } from '../../data'
import { pairFor } from './marketData'
import { MarketSelector, compactUsd } from './MarketSelector'

export function MarketStrip({
  market,
  selectMarket,
  dialog,
  setDialog,
  openTicket,
  preferences,
  preference,
}) {
  const change = market.price - market.price / (1 + market.change / 100)
  const close = () => setDialog(null)
  return (
    <>
      <div className="tt-strip">
        <button
          className="tt-select-market"
          aria-label={'Select market, ' + pairFor(market)}
          onClick={() => setDialog('markets')}
        >
          <b className={'tt-coin coin-' + market.color}>{market.symbol === 'BTC' ? '₿' : market.symbol[0]}</b>
          <span>
            {pairFor(market)} <i>{market.leverage}×</i>
            <b>{usd(market.price)}</b>
          </span>
          <ChevronDown size={11} />
        </button>
        <div className="tt-change">
          <small>24h Change</small>
          <b className={change >= 0 ? 'tt-up' : 'tt-down'}>
            {market.change > 0 ? '+' : ''}
            {market.change}% / {usd(change)}
          </b>
        </div>
        <button className="tt-cap" onClick={() => setDialog('cap')}>
          <small>
            Position Cap <Info size={11} />
          </small>
          <b>{compactUsd(market.cap)}</b>
        </button>
        <div>
          <small>Mark</small>
          <b>{usd(market.price)}</b>
        </div>
        <div>
          <small>Oracle</small>
          <b>{usd(market.price * 1.0003)}</b>
        </div>
        <div className="tt-volume">
          <small>24h Volume</small>
          <b>{market.volume}</b>
        </div>
        <div className="tt-oi">
          <small>Open Interest</small>
          <b>{compactUsd(market.openInterest)}</b>
        </div>
        <div>
          <small>Funding / Countdown</small>
          <b>0.0013% / 50:49</b>
        </div>
        {dialog === 'cap' && (
          <Modal title="Position cap breakdown" onClose={close}>
            <p>Market cap for {pairFor(market)} in this simulation.</p>
            <dl className="tt-lines">
              <div>
                <dt>Maximum position value</dt>
                <dd>{usd(market.cap, 0)}</dd>
              </div>
              <div>
                <dt>Maximum leverage</dt>
                <dd>{market.leverage}×</dd>
              </div>
            </dl>
          </Modal>
        )}
      </div>
      <div className="tt-mobile-quote">
        <div>
          <strong>{usd(market.price)}</strong>
          <span className={change >= 0 ? 'tt-up' : 'tt-down'}>
            {change >= 0 ? '+' : ''}
            {market.change}% / {usd(change)}
          </span>
        </div>
        <button onClick={openTicket}>Trade</button>
      </div>
      <details className="tt-market-details">
        <summary>Market details</summary>
        <dl>
          <dt>Mark</dt><dd>{usd(market.price)}</dd>
          <dt>Oracle</dt><dd>{usd(market.price * 1.0003)}</dd>
          <dt>Funding / Countdown</dt><dd>0.0013% / 50:49</dd>
        </dl>
      </details>
      {dialog === 'markets' && <MarketSelector {...{ selectMarket, close, preferences, preference }} />}
    </>
  )
}
