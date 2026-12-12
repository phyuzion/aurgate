import { number } from '../../data'

export function RuleValue({ rule, plan, noLimit, setNoLimit, showMarkets, separateDrawdownType = false }) {
  if (rule === 'drawdownType') return plan.trailing ? 'Trailing' : 'Static'
  if (rule === 'markets')
    return (
      <>
        {plan.name === 'Max' ? (
          <button className="cg-link" onClick={showMarkets}>
            160+ markets
          </button>
        ) : (
          '160+ markets'
        )}
        <small>Up to {plan.leverage}x leverage</small>
      </>
    )
  if (rule === 'size')
    return (
      <>
        {number(plan.size)} {plan.currency}
      </>
    )
  if (rule === 'split') return plan.split
  if (rule === 'time') return 'None'
  const percentages = plan[rule].split(' / ')
  return (
    <>
      {percentages.join(' → ')}{' '}
      {rule === 'drawdown' && !separateDrawdownType && <em>{plan.trailing ? 'trailing' : 'static'}</em>}
      {plan[rule] !== 'No limit' && (
        <small>
          {percentages.map((pct) => number((plan.size * parseFloat(pct)) / 100)).join(' → ')}{' '}
          {plan.currency}
        </small>
      )}
      {rule === 'daily' && Boolean(plan.addOn) && (
        <label className="cg-addon">
          <input
            type="checkbox"
            role="switch"
            checked={noLimit}
            onChange={(e) => setNoLimit(e.target.checked)}
          />
          No limit <b>+${plan.addOn}</b>
        </label>
      )}
    </>
  )
}
