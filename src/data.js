export const markets = [
  { symbol: 'BTC', name: 'Bitcoin', sector: 'Crypto', price: 97842.50, change: 2.34, volume: '$1.82B', leverage: 10, color: 'amber' },
  { symbol: 'ETH', name: 'Ethereum', sector: 'Crypto', price: 3421.18, change: 1.82, volume: '$794.6M', leverage: 10, color: 'lilac' },
  { symbol: 'SOL', name: 'Solana', sector: 'Crypto', price: 178.64, change: -0.82, volume: '$239.8M', leverage: 10, color: 'mint' },
  { symbol: 'NDX', name: 'Nasdaq 100', sector: 'Indices', price: 21502.40, change: 0.62, volume: '$72.1M', leverage: 20, color: 'blue' },
  { symbol: 'GOLD', name: 'Gold', sector: 'Commodities', price: 2647.52, change: -0.37, volume: '$29.3M', leverage: 10, color: 'amber' },
  { symbol: 'EUR', name: 'EUR / USD', sector: 'FX', price: 1.09, change: 0.16, volume: '$8.1M', leverage: 10, color: 'blue' },
]

export const competitions = [
  { id: 'index-open', name: 'Index Trading Open', subtitle: 'Trade Nasdaq 100, gold and Bitcoin in a timed simulation.', status: 'Live', prize: '$100,000', reward: 'in evaluation accounts', dates: 'Dec 8–15', entrants: 1428, tone: 'green' },
  { id: 'winter-qualifier', name: 'Winter Qualifier', subtitle: 'A five-day competition across major crypto markets.', status: 'Upcoming', prize: '$50,000', reward: 'in evaluation accounts', dates: 'Dec 18–23', entrants: 680, tone: 'blue' },
  { id: 'digital-asset-cup', name: 'Digital Asset Cup', subtitle: 'The closing results from our November crypto competition.', status: 'Ended', prize: '$25,000', reward: 'in evaluation accounts', dates: 'Nov 19–26', entrants: 2310, tone: 'gold' },
]

export const leaderboard = [
  { name: 'Northstar', initials: 'NO', color: 'mint', payouts: 4, paid: 12450.50, points: 16240, pnl: 8212.70 },
  { name: 'Marlow', initials: 'MA', color: 'lilac', payouts: 3, paid: 8910.20, points: 14370, pnl: 7040.25 },
  { name: 'Clearwater', initials: 'CL', color: 'blue', payouts: 5, paid: 7481.15, points: 13920, pnl: 5921.32 },
  { name: 'Sora', initials: 'SO', color: 'amber', payouts: 2, paid: 6200, points: 15190, pnl: 4693.75 },
  { name: 'Fieldnote', initials: 'FI', color: 'mint', payouts: 3, paid: 5104.72, points: 11520, pnl: 4175.20 },
  { name: 'Oriel', initials: 'OR', color: 'lilac', payouts: 2, paid: 4418.43, points: 10600, pnl: 3690.50 },
  { name: 'Aster Lane', initials: 'AL', color: 'blue', payouts: 2, paid: 3721.80, points: 9440, pnl: 3294.30 },
  { name: 'Undercurrent', initials: 'UN', color: 'amber', payouts: 1, paid: 2876, points: 8540, pnl: 2769.50 },
  { name: 'Dayline', initials: 'DA', color: 'mint', payouts: 2, paid: 2140.33, points: 9230, pnl: 1955.12 },
  { name: 'Helix', initials: 'HE', color: 'blue', payouts: 1, paid: 1804.10, points: 8400, pnl: 1590.75 },
]

export const usd = (value, digits = 2) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD', minimumFractionDigits: digits, maximumFractionDigits: digits,
}).format(value)
export const number = value => new Intl.NumberFormat('en-US').format(value)
export const accountSize = value => '$' + number(value / 1000) + 'K'
export const signed = value => (value >= 0 ? '+' : '−') + Math.abs(value).toFixed(2) + '%'
