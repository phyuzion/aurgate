import { Token } from '../ui'

export function MarketName({ market }) {
  return <span className="identity"><Token color={market.color}>{market.symbol.slice(0, 1)}</Token><span><strong>{market.symbol}/USD</strong><small>{market.name}</small></span></span>
}
