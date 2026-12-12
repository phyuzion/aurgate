import { Token } from '../ui'

export function Trader({ trader }) {
  return <span className="identity"><Token color={trader.color}>{trader.initials}</Token><strong>{trader.name}</strong></span>
}
