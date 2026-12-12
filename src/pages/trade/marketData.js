import { markets } from '../../data'

const extraMarkets = [
  {
    symbol: 'NVDA',
    name: 'NVIDIA',
    sector: 'Equity',
    price: 185.68,
    change: 0.41,
    volume: '$17.8M',
    leverage: 5,
    color: 'mint',
  },
  {
    symbol: 'US10Y',
    name: '10-Year Treasury',
    sector: 'Rates',
    price: 110.25,
    change: -0.12,
    volume: '$2.6M',
    leverage: 5,
    color: 'blue',
  },
  {
    symbol: 'SPACE',
    name: 'Space · sample pre-IPO',
    sector: 'Pre-IPO',
    price: 52.4,
    change: 0.94,
    volume: '$1.4M',
    leverage: 3,
    color: 'lilac',
    isNew: true,
  },
]
export const terminalMarkets = [...markets, ...extraMarkets].map((m, index) => {
  const volumeUsd = parseFloat(m.volume.slice(1)) * (m.volume.endsWith('B') ? 1e9 : 1e6)
  return {
    ...m,
    leverage: m.symbol === 'BTC' ? 6 : m.leverage,
    volumeUsd,
    cap: index < 3 ? 1e6 : 250000,
    openInterest: volumeUsd * 0.81,
  }
})
export const symbolFromPair = (pair) => pair?.split(/[-/]/)[0]
export const pairFor = (market) => market.symbol + '-USDC'
export const quote = (value, digits = 2) =>
  Number(value).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })

export function tickFor(market) {
  if (market.price < 10) return 0.0001
  if (market.price < 1000) return 0.01
  return 0.1
}

export function bookLevels(market, step, side) {
  const sign = side === 'asks' ? 1 : -1
  let total = 0
  return Array.from({ length: 12 }, (_, i) => {
    const amount = (0.2 + Math.abs(Math.sin(i * 7.31 + market.price + sign)) * 2.64) * (50000 / market.price)
    total += amount
    return { price: Math.round(market.price / step) * step + sign * step * (i + 1), amount, total }
  })
}

export function marketPosition(orders, market) {
  return orders
    .filter((order) => order.status === 'Filled' && symbolFromPair(order.market) === market.symbol)
    .reduce((qty, order) => qty + ((order.side === 'Buy' ? 1 : -1) * order.size) / order.price, 0)
}

export const marginInUse = (orders) =>
  orders
    .filter((order) => ['Open', 'Filled'].includes(order.status))
    .reduce((sum, order) => sum + order.size / (order.leverage || 1), 0)

export const estimatePnl = (order, mark) =>
  order.size * (mark / order.price - 1) * (order.side === 'Sell' ? -1 : 1)
