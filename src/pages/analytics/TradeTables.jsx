import { Fragment, useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { TableFrame } from '../../components/TableFrame'
import { Table } from '../../ui'
import { usd } from '../../data'
import { quantityOf, oppositeSide } from './orderHistory'
import { assetOf, dateLabel, duration, entryTime, exitTime, feesOf, netOf } from './statistics'

const tradeColumns = [
  'Date',
  'Asset',
  'Size',
  'Entry / Exit',
  'Side',
  'P&L',
  'Fees',
  'Slippage',
  'Funding',
  'Net P&L',
  'Hold',
  'Status',
]
const quantity = (order) => quantityOf(order).toLocaleString('en-US', { maximumFractionDigits: 6 })

export function TradeTable({ orders }) {
  const [expanded, setExpanded] = useState(null)
  const trades = orders.filter((o) => o.status === 'Closed' || o.status === 'Filled')
  return (
    <TableFrame minimumWidth={1120} className="an-data-grid">
      <table>
        <thead>
          <tr>
            {tradeColumns.map((label) => (
              <th key={label}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {!trades.length && (
            <tr>
              <td colSpan={tradeColumns.length}>No trades yet</td>
            </tr>
          )}
          {trades.map((order) => {
            const open = entryTime(order),
              close = exitTime(order),
              active = expanded === order.id,
              done = order.status === 'Closed'
            return (
              <Fragment key={order.id}>
                <tr>
                  <td data-label={tradeColumns[0]}>
                    <button
                      className="an-expand"
                      aria-expanded={active}
                      aria-label={'Trade details ' + order.id}
                      onClick={() => setExpanded(active ? null : order.id)}
                    >
                      {active ? <ChevronDown size={13} /> : <ChevronRight size={13} />} {dateLabel(open)}
                    </button>
                  </td>
                  <td data-label={tradeColumns[1]}>{assetOf(order)}</td>
                  <td data-label={tradeColumns[2]}>{quantity(order)}</td>
                  <td data-label={tradeColumns[3]}>
                    {usd(order.price)} / {done ? usd(order.exitPrice) : '—'}
                  </td>
                  <td data-label={tradeColumns[4]}>{order.side}</td>
                  <td data-label={tradeColumns[5]}>{done ? usd(order.pnl) : '—'}</td>
                  <td data-label={tradeColumns[6]}>{usd(feesOf(order))}</td>
                  <td data-label={tradeColumns[7]}>{usd(order.slippageCost || 0)}</td>
                  <td data-label={tradeColumns[8]}>{usd(order.funding || 0)}</td>
                  <td data-label={tradeColumns[9]}>{usd(netOf(order))}</td>
                  <td data-label={tradeColumns[10]}>{open !== null && close !== null ? duration(close - open) : '—'}</td>
                  <td data-label={tradeColumns[11]}>{done ? 'Closed' : 'Open'}</td>
                </tr>
                {active && (
                  <tr className="an-detail">
                    <td colSpan={tradeColumns.length}>
                      <strong>
                        {order.market} · {order.side}
                      </strong>
                      <div>
                        {order.type} · {usd(order.size)} notional · {order.leverage || 1}×
                      </div>
                      <div>
                        Entry · {dateLabel(open)} · {order.side} {quantity(order)} @ {usd(order.price)} · Fee{' '}
                        {usd(order.entryFee || 0)}
                      </div>
                      {done && (
                        <div>
                          Exit · {dateLabel(close)} · {oppositeSide(order.side)} {quantity(order)} @{' '}
                          {usd(order.exitPrice)} · Fee {usd(order.exitFee || 0)}
                        </div>
                      )}
                      <div>Order {order.id}</div>
                    </td>
                  </tr>
                )}
              </Fragment>
            )
          })}
        </tbody>
      </table>
    </TableFrame>
  )
}

export function OrderTable({ orders }) {
  const [asset, setAsset] = useState('All assets')
  const assets = [...new Set(orders.map(assetOf))]
  const visible = orders.filter((o) => asset === 'All assets' || asset === assetOf(o))
  return (
    <>
      <label className="an-asset-filter">
        Asset{' '}
        <select value={asset} onChange={(e) => setAsset(e.target.value)}>
          <option>All assets</option>
          {assets.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <div className="an-data-grid">
        <Table
          columns={[
            'Asset',
            'Side',
            'Type',
            'Size',
            'Fill Price',
            'Fees',
            'Trigger Price',
            'Status',
            'Reason',
            'Created',
            'Filled',
          ]}
          empty="No orders yet"
          rows={visible.map((order) => {
            const filled = ['Closed', 'Filled'].includes(order.status)
            return {
              key: order.id,
              cells: [
                assetOf(order),
                order.side,
                [
                  order.type,
                  order.type === 'Limit' ? '@ ' + usd(order.price) : '',
                  order.reduceOnly ? 'Reduce Only' : '',
                ]
                  .filter(Boolean)
                  .join(' '),
                quantity(order),
                filled ? usd(order.price) : '—',
                usd(feesOf(order)),
                order.triggerPrice ? usd(order.triggerPrice) : '—',
                filled ? 'Filled' : order.status,
                order.reason || '—',
                dateLabel(order.createdAt),
                filled ? dateLabel(entryTime(order)) : '—',
              ],
            }
          })}
        />
      </div>
    </>
  )
}
