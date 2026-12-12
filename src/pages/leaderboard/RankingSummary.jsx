import { useState, useEffect } from 'react'
import { ChevronRight } from 'lucide-react'
import { number, usd } from '../../data'

function nextDrop() {
  const now = new Date()
  const target = new Date(now)
  target.setUTCHours(18, 0, 0, 0)
  target.setUTCDate(target.getUTCDate() + ((5 - target.getUTCDay() + 7) % 7))
  if (target <= now) target.setUTCDate(target.getUTCDate() + 7)
  const remaining = Math.floor((target - now) / 1000)
  return [
    Math.floor(remaining / 86400) + 'd',
    (Math.floor(remaining / 3600) % 24) + 'h',
    (Math.floor(remaining / 60) % 60) + 'm',
    (remaining % 60) + 's',
  ].join(' ')
}
function DropCountdown() {
  const [time, setTime] = useState(nextDrop)
  useEffect(() => {
    const timer = setInterval(() => setTime(nextDrop()), 1000)
    return () => clearInterval(timer)
  }, [])
  const parts = time.split(' ')
  return (
    <strong>
      {parts.slice(0, 3).join(' ')}
      <span className="lb-desktop"> {parts[3]}</span>
    </strong>
  )
}
export function RankingSummary({ points, period, factor, showPayouts, paid = 0 }) {
  if (points)
    return (
      <div className="lb-cards lb-points">
        <article>
          <small>Next Drop</small>
          <DropCountdown />
          <small>Every Saturday 3:00 AM KST</small>
        </article>
        <article>
          <small>Traders ranked</small>
          <strong>{number(13341)}</strong>
          <small>All time</small>
        </article>
      </div>
    )
  return (
    <>
      <div className="lb-cards lb-payouts">
        <article>
          <small>
            <span className="lb-desktop">
              Total paid {period === 'All time' ? 'all time' : 'in ' + period}
            </span>
            <span className="lb-mobile">Paid {period === 'All time' ? 'all time' : 'in ' + period}</span>
            <button onClick={showPayouts}>
              <span className="lb-desktop">See Payouts</span>
              <ChevronRight size={12} aria-label="See Payouts" />
            </button>
          </small>
          <strong>
            <i>$</i>
            <span className="lb-desktop">{number(Math.round(460820.74 * factor * 100) / 100)}</span>
            <span className="lb-mobile">{(460.82074 * factor).toFixed(2)}K</span>
          </strong>
          <small className="lb-desktop">across {Math.round(743 * factor)} payouts</small>
          <small className="lb-mobile lb-today">+$7.2K today</small>
        </article>
        <article>
          <small>Paid today</small>
          <strong>
            <i>$</i>7,219.83
          </strong>
          <small>27 payouts settled</small>
        </article>
        <article>
          <small>Funded traders {period === 'All time' ? 'all time' : 'in ' + period}</small>
          <strong>{number(Math.round(264 * factor))}</strong>
          <small>
            <span className="lb-desktop">
              #1 single payout <em>{usd(12181.99 * factor)}</em>
            </span>
            <span className="lb-mobile">
              Top payout <em>${(12.18199 * factor).toFixed(1)}K</em>
            </span>
          </small>
        </article>
      </div>
      <div className="lb-self">
        <i>AG</i>
        <div>
          <small>Your rank</small>
          <em>Unranked</em>
        </div>
        <div>
          <small>Paid</small>
          {usd(paid)}
        </div>
      </div>
    </>
  )
}
