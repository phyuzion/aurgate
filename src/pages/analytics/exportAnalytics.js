import { downloadFile } from '../settings/download'
import { netOf, feesOf } from './statistics'

export function exportAnalytics(account, orders, tab) {
  const data = tab === 'trades' ? orders.filter((o) => ['Filled', 'Closed'].includes(o.status)) : orders
  const rows = [
    [
      'Account',
      'Order',
      'Asset',
      'Side',
      'Type',
      'Size',
      'Entry price',
      'Exit price',
      'Status',
      'Gross P&L',
      'Fees',
      'Net P&L',
      'Created',
      'Closed',
    ],
  ]
  for (const order of data) {
    rows.push([
      account.id,
      order.id,
      order.market,
      order.side,
      order.type,
      order.size,
      order.price,
      order.exitPrice,
      order.status,
      order.pnl,
      feesOf(order),
      netOf(order),
      order.createdAt && new Date(order.createdAt).toISOString(),
      order.closedAt && new Date(order.closedAt).toISOString(),
    ])
  }
  const csv = rows
    .map((row) => row.map((value) => '"' + String(value ?? '').replaceAll('"', '""') + '"').join(','))
    .join('\r\n')
  downloadFile(account.id + '-' + tab + '.csv', csv, 'text/csv;charset=utf-8')
}
