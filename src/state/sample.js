import { markets } from '../data.js'

export function demoPortfolio(now = Date.now()) {
  const orders = []
  const accounts = [
    ['AG-2510', 'Classic Evaluation', 'Evaluation', 25000, 6],
    ['AG-5020', 'Max Funded', 'Funded', 50000, 5],
    ['AG-5030', 'Practice account', 'Trial', 5000, 6],
  ].map(([id, name, stage, size, drawdown], index) => {
    let equity = size
    const returns =
      index === 2
        ? []
        : [
            16, 28, -14, 20, 12, -9, 30, 7, -13, 33, 11, 21, -28, 5, 40, -12, 25, 9, 20, -15, 32, 19, -8,
            21, 18, -14, 33, 12,
          ]
    returns.forEach((points, i) => {
      const market = markets[(i + index) % 3]
      const price = market.price
      const amount = size / 2
      const side = i % 3 ? 'Buy' : 'Sell'
      const pnl = (size * points) / 10000
      const fee = Math.round(amount * 0.045) / 100
      const exitPrice = price * (1 + ((side === 'Buy' ? 1 : -1) * pnl) / amount)
      const closedAt = now - (returns.length - 1 - i) * 86400000 - ((i % 3) + 1) * 3600000
      const createdAt = closedAt - (15 + i * 4) * 60000
      orders.unshift({
        id: id + '-' + i,
        account: id,
        market: market.symbol + '/USD',
        size: amount,
        price,
        quantity: amount / price,
        type: 'Market',
        side,
        status: 'Closed',
        createdAt,
        filledAt: createdAt,
        closedAt,
        exitPrice,
        leverage: 2,
        pnl,
        entryFee: fee,
        exitFee: fee,
      })
      equity += pnl - 2 * fee
    })
    return {
      id,
      name,
      stage,
      size,
      equity: Math.round(equity * 100) / 100,
      drawdown,
      split: stage === 'Trial' ? 0 : 80,
      daily: 3,
      target: stage === 'Funded' ? 0 : 10,
      phases: [10],
      createdAt: now - 30 * 86400000,
    }
  })
  return { accounts, orders, selectedAccount: accounts[0].id }
}
