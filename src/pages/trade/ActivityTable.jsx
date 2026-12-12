import { useState } from 'react'
import { Columns3 } from 'lucide-react'
import { usd } from '../../data'
import { orderHistory } from '../analytics/orderHistory'
import { Table, Modal } from '../../ui'
import { estimatePnl, quote, symbolFromPair, terminalMarkets } from './marketData'

const columnsByTab = {
  Positions: [
    'Coin',
    'Size',
    'Position Value',
    'Entry Price',
    'Mark Price',
    'Unrealized PnL',
    'Realized PnL',
    'Breach Price',
    'Pass Price',
    'Margin',
    'Funding',
    'TP/SL',
    'Close',
  ],
  'Open Orders': ['Coin', 'Side', 'Order Type', 'Size', 'Limit Price', 'Order Value', 'Status', 'Actions'],
  'Trade History': ['Time', 'Coin', 'Direction', 'Price', 'Size', 'Trade Value', 'Fee', 'Closed PnL'],
  'Funding History': ['Time', 'Coin', 'Size', 'Position Side', 'Payment', 'Funding Rate'],
}

export function ActivityTable({ activity, orders, account, accounts, trade, preferences }) {
  const [cancelId, setCancelId] = useState(null)
  const [customize, setCustomize] = useState(false)
  const [excluded, setExcluded] = useState([])
  const columns = columnsByTab[activity]
  const showPnl = (value) => (preferences.hidePnl ? '••••' : usd(value))
  let rows = []
  let empty = 'No funding history found'
  if (activity === 'Positions') {
    empty = 'No positions found'
    rows = orders
      .filter((o) => o.status === 'Filled')
      .map((o) => {
        const symbol = symbolFromPair(o.market)
        const mark = terminalMarkets.find((m) => m.symbol === symbol)?.price || o.price
        const sign = o.side === 'Sell' ? -1 : 1
        const pnl = estimatePnl(o, mark)
        const owner = accounts?.find((a) => a.id === o.account) || account
        const floor = owner ? owner.size * (1 - owner.drawdown / 100) : 0
        const goal = owner ? owner.size * (1 + owner.target / 100) : 0
        const trigger = (equity) =>
          Math.max(0, o.price * (1 + (sign * (equity - (owner?.equity || 0))) / o.size))
        return {
          key: o.id,
          cells: [
            symbol,
            quote((sign * o.size) / o.price, 5),
            usd(o.size),
            usd(o.price),
            usd(mark),
            <span className={pnl < 0 ? 'tt-down' : 'tt-up'}>{showPnl(pnl)}</span>,
            showPnl(0),
            usd(trigger(floor)),
            owner?.target ? usd(trigger(goal)) : '—',
            usd(o.size / (o.leverage || 1)),
            usd(0),
            [o.takeProfit, o.stopLoss].map((v) => (v ? usd(v) : '—')).join(' / '),
            <button onClick={() => trade.close(o)}>Close</button>,
          ],
        }
      })
  } else if (activity === 'Open Orders') {
    empty = 'No open orders found'
    rows = orders
      .filter((o) => o.status === 'Open')
      .map((o) => ({
        key: o.id,
        cells: [
          symbolFromPair(o.market),
          o.side,
          o.type,
          quote(o.size / o.price, 5),
          usd(o.price),
          usd(o.size),
          o.status,
          <div className="tt-inline">
            <button onClick={() => trade.changeOpenOrder(o.id, 'Filled')}>Simulate fill</button>
            <button
              onClick={() =>
                preferences.skipCancelOrderConfirm
                  ? trade.changeOpenOrder(o.id, 'Cancelled')
                  : setCancelId(o.id)
              }
            >
              Cancel
            </button>
          </div>,
        ],
      }))
  } else if (activity === 'Trade History') {
    empty = 'No trade history found'
    rows = orderHistory(orders)
      .filter((order) => order.status === 'Filled')
      .sort((a, b) => (b.filledAt || b.createdAt || 0) - (a.filledAt || a.createdAt || 0))
      .map((fill) => {
        const time = fill.filledAt || fill.createdAt
        return {
          key: fill.id,
          cells: [
            time ? new Date(time).toLocaleTimeString() : '—',
            symbolFromPair(fill.market),
            (fill.reduceOnly ? 'Close ' : 'Open ') + fill.side,
            usd(fill.price),
            quote(fill.quantity, 5),
            usd(fill.size),
            usd(fill.reduceOnly ? fill.exitFee : fill.entryFee),
            showPnl(fill.pnl || 0),
          ],
        }
      })
  }
  const visible = columns.filter((c) => !excluded.includes(c))

  return (
    <div className="tt-history-table" data-activity={activity}>
      <Table
        columns={visible}
        rows={rows.map((row) => ({
          ...row,
          cells: row.cells.filter((_, i) => visible.includes(columns[i])),
        }))}
        empty={empty}
      />
      <button
        className="tt-columns"
        title="Toggle columns"
        aria-label="Toggle columns"
        onClick={() => setCustomize(true)}
      >
        <Columns3 size={13} />
      </button>
      {cancelId && (
        <Modal title="Cancel order?" onClose={() => setCancelId(null)}>
          <p>Confirm cancellation of this open order.</p>
          <div className="tt-inline">
            <button onClick={() => setCancelId(null)}>Keep order</button>
            <button
              onClick={() => {
                trade.changeOpenOrder(cancelId, 'Cancelled')
                setCancelId(null)
              }}
            >
              Confirm
            </button>
          </div>
        </Modal>
      )}
      {customize && (
        <Modal title="Display columns" onClose={() => setCustomize(false)}>
          <div className="tt-column-checks">
            {columns.map((c) => (
              <label key={c}>
                <input
                  type="checkbox"
                  checked={!excluded.includes(c)}
                  disabled={visible.length === 1 && visible.includes(c)}
                  onChange={() =>
                    setExcluded(excluded.includes(c) ? excluded.filter((v) => v !== c) : [...excluded, c])
                  }
                />{' '}
                {c}
              </label>
            ))}
          </div>
        </Modal>
      )}
    </div>
  )
}
