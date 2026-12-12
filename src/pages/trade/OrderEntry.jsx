import { OrderEstimate } from './OrderEstimate'
import { LeverageDialog } from './LeverageDialog'
import { AccountRisk } from './AccountRisk'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpDown, Settings } from 'lucide-react'
import { Modal } from '../../ui'
import { usd } from '../../data'
import { marginInUse, marketPosition, quote, symbolFromPair } from './marketData'

export function OrderEntry({
  market,
  account,
  preferences,
  risk,
  preference,
  mobile,
  orders,
  trade,
  type,
  setType,
  price,
  setPrice,
  side,
  setSide,
  dialog,
  setDialog,
  submitted,
}) {
  const [amount, setAmount] = useState('')
  const [unit, setUnit] = useState('USDC')
  const automatic = preferences.maxLeverageMarkets?.includes(market.symbol)
  const [leverage, setLeverage] = useState(automatic ? market.leverage : 1)
  const [marginMode, setMarginMode] = useState('Cross')
  const [reduce, setReduce] = useState(false)
  const [targets, setTargets] = useState(false)
  const [takeProfit, setTakeProfit] = useState('')
  const [stopLoss, setStopLoss] = useState('')
  const [slippage, setSlippage] = useState(8)
  const quotePrice = type === 'Limit' && Number(price) > 0 ? Number(price) : market.price
  const requestedQty = unit === 'USDC' ? Number(amount) / quotePrice : Number(amount)
  const qty = market.symbol === 'BTC' ? Math.floor(requestedQty * 100000 + 1e-10) / 100000 : requestedQty
  const dollars = qty * quotePrice
  const margin = dollars / leverage
  const used = marginInUse(orders)
  const available = account ? Math.max(0, account.equity - used) : 0
  const power = available * leverage
  const position = marketPosition(orders, market)
  const scale = power ? Math.min(100, Math.round((100 * dollars) / power)) : 0
  const closeable = orders.find(
    (o) => o.status === 'Filled' && symbolFromPair(o.market) === market.symbol && o.side !== side
  )
  const canReduce = reduce && closeable && type === 'Market'
  const valid =
    account &&
    (reduce
      ? canReduce
      : dollars > 0 &&
        dollars <= market.cap &&
        margin <= available &&
        (type !== 'Limit' || Number(price) > 0))
  function setPct(value) {
    const fraction = Math.max(0, Math.min(100, Number(value))) / 100
    const units = unit === 'USDC' ? 1 : quotePrice
    setAmount((Math.floor(((power * fraction) / units) * 1e6) / 1e6).toString())
  }
  function switchUnit() {
    const toQuote = unit !== 'USDC'
    setAmount(amount ? String(Number((toQuote ? dollars : qty).toFixed(6))) : '')
    setUnit(toQuote ? 'USDC' : market.symbol)
  }
  function submit(e) {
    e.preventDefault()
    if (!valid) return
    if (canReduce) {
      trade.close(closeable)
      return
    }
    trade.add({
      market: market.symbol + '/USD',
      side,
      type,
      quantity: qty,
      size: dollars,
      price: quotePrice,
      leverage,
      marginMode,
      account: account.id,
      status: type === 'Limit' ? 'Open' : 'Filled',
      slippage,
      takeProfit: targets && takeProfit ? Number(takeProfit) : null,
      stopLoss: targets && stopLoss ? Number(stopLoss) : null,
    })
    if (preferences.persistPctAfterOrder) {
      const remaining = Math.max(0, power - dollars)
      const units = unit === 'USDC' ? 1 : quotePrice
      setAmount(String(Number(((remaining * scale) / 100 / units).toFixed(6))))
    } else if (!preferences.persistSizeAfterOrder) {
      setAmount('')
    }
    submitted(type)
  }
  return (
    <section aria-label="Order Entry" className="tt-card tt-order">
      <form onSubmit={submit}>
        <div className="tt-order-tools">
          <select aria-label="Order type" value={type} onChange={(e) => setType(e.target.value)}>
            <option>Market</option>
            <option>Limit</option>
          </select>
          <button type="button" onClick={() => setDialog('leverage')}>
            {marginMode} {leverage}x ⌄
          </button>
          <Link aria-label="Trading Settings" title="Trading Settings" to="/settings/trading">
            <Settings size={15} />
          </Link>
        </div>
        <div className="tt-sides">
          {['Buy', 'Sell'].map((s) => (
            <button
              type="button"
              key={s}
              aria-pressed={s === side}
              className={'side-' + s}
              onClick={() => setSide(s)}
            >
              {s === 'Buy' ? 'Buy / Long' : 'Sell / Short'}
            </button>
          ))}
        </div>
        {type === 'Limit' && (
          <label className="tt-input-row">
            Limit price{' '}
            <input
              aria-label="Limit price"
              required
              type="number"
              min="0.000001"
              step="any"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder={String(market.price)}
            />
          </label>
        )}
        <div className="tt-size-box">
          <div>
            <input
              aria-label="Value"
              type="number"
              min="0"
              step="any"
              placeholder="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ width: Math.min(13, Math.max(1.28, String(amount).length + 0.28)) + 'ch' }}
            />
            <button type="button" title="Change size unit" onClick={switchUnit}>
              {unit} <ArrowUpDown size={12} />
            </button>
          </div>
          <small>{unit === 'USDC' ? quote(qty, qty ? 5 : 0) + ' ' + market.symbol : usd(dollars)}</small>
        </div>
        <div className="tt-size-slider">
          <input
            type="range"
            aria-label="Size"
            min="0"
            max="100"
            value={scale}
            disabled={!power}
            onChange={(e) => setPct(e.target.value)}
          />
          <label>
            <input
              type="number"
              aria-label="Size percent"
              min="0"
              max="100"
              value={scale}
              disabled={!power}
              onChange={(e) => setPct(e.target.value)}
            />{' '}
            %
          </label>
          <button type="button" disabled={!power} onClick={() => setPct(100)}>
            MAX
          </button>
        </div>
        <dl className="tt-lines">
          <div>
            <dt>Buying Power</dt>
            <dd>{account ? quote(power) + ' USDC' : 'N/A'}</dd>
          </div>
          <div>
            <dt>Current Position</dt>
            <dd>
              {quote(position, position ? 5 : 0)} {market.symbol}
            </dd>
          </div>
        </dl>
        <label className="tt-toggle">
          <input type="checkbox" checked={reduce} onChange={(e) => setReduce(e.target.checked)} />
          Reduce Only
        </label>
        {reduce && (
          <small>
            {canReduce
              ? 'Close the first matching position at a simulated exit price.'
              : 'Select Market and the opposite side of an open position.'}
          </small>
        )}
        <label className="tt-toggle">
          <input type="checkbox" checked={targets} onChange={(e) => setTargets(e.target.checked)} />
          Take Profit / Stop Loss
        </label>
        {targets && (
          <div className="tt-targets">
            <label>
              Take profit
              <input
                aria-label="Take profit price"
                type="number"
                step="any"
                min="0.000001"
                value={takeProfit}
                onChange={(e) => setTakeProfit(e.target.value)}
              />
            </label>
            <label>
              Stop loss
              <input
                aria-label="Stop loss price"
                type="number"
                step="any"
                min="0.000001"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
              />
            </label>
          </div>
        )}
        {account ? (
          <button type="submit" className={'tt-submit side-' + side} disabled={!valid}>
            {reduce
              ? 'Close position'
              : mobile
                ? 'Place Order'
                : side === 'Buy'
                  ? 'Buy / Long ' + market.symbol
                  : 'Sell / Short ' + market.symbol}
          </button>
        ) : (
          <Link className="tt-submit" to="/challenges">
            Buy a challenge to trade
          </Link>
        )}
        <OrderEstimate
          {...{ account, dollars, margin, quotePrice, side, slippage }}
          editSlippage={() => setDialog('slippage')}
        />
      </form>
      <AccountRisk {...{ account, orders, preferences, used, risk }} />
      {dialog === 'leverage' && (
        <LeverageDialog
          market={market}
          leverage={leverage}
          mode={marginMode}
          automatic={automatic}
          close={() => setDialog(null)}
          confirm={(choice) => {
            setLeverage(choice.leverage)
            setMarginMode(choice.mode)
            const saved = preferences.maxLeverageMarkets || []
            preference?.(
              'maxLeverageMarkets',
              choice.max
                ? [...new Set([...saved, market.symbol])]
                : saved.filter((symbol) => symbol !== market.symbol)
            )
            setDialog(null)
          }}
        />
      )}
      {dialog === 'slippage' && (
        <Modal title="Max slippage" onClose={() => setDialog(null)}>
          <form
            className="tt-modal-form"
            onSubmit={(e) => {
              e.preventDefault()
              setDialog(null)
            }}
          >
            <label>
              Maximum slippage (%)
              <input
                required
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={slippage}
                onChange={(e) => setSlippage(e.target.value)}
              />
            </label>
            <button>Save</button>
          </form>
        </Modal>
      )}
    </section>
  )
}
