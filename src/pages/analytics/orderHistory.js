export const quantityOf = (order) => order.quantity ?? (order.price > 0 ? order.size / order.price : 0)
export const oppositeSide = (side) => (side === 'Buy' ? 'Sell' : 'Buy')

// A position persists through its close in the simulator. Rebuild the original orders
// so partial closes do not create duplicate entries in account history.
export function orderHistory(positions) {
  const entries = new Map()
  const exits = []
  for (const position of positions) {
    const entryId = position.entryOrderId || position.id
    const quantity = quantityOf(position)
    const existing = entries.get(entryId)
    if (existing) {
      existing.quantity += quantity
      existing.size += position.size
      existing.entryFee += position.entryFee || 0
    } else {
      entries.set(entryId, {
        ...position,
        id: entryId,
        quantity,
        status: position.status === 'Closed' ? 'Filled' : position.status,
        entryFee: position.entryFee || 0,
        exitFee: 0,
        closedAt: null,
        exitPrice: null,
        pnl: 0,
        reason: position.reason || (position.status === 'Cancelled' ? 'Cancelled by trader' : ''),
      })
    }
    if (position.status === 'Closed')
      exits.push({
        id: position.id + '-exit',
        account: position.account,
        market: position.market,
        side: oppositeSide(position.side),
        type: 'Market',
        reduceOnly: true,
        quantity,
        size: quantity * position.exitPrice,
        price: position.exitPrice,
        pnl: position.pnl ?? 0,
        status: 'Filled',
        entryFee: 0,
        exitFee: position.exitFee || 0,
        createdAt: position.closedAt,
        filledAt: position.closedAt,
      })
  }
  return [...exits, ...entries.values()].sort(
    (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0),
  )
}
