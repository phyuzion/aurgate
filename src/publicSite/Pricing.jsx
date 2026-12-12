import { hrefFor } from '../paths'
import { useState } from 'react'
import { productsFor, sizes } from '../pages/challenges/catalogue'

const money = (amount) => '$' + amount.toLocaleString('en-US')
const sections = [
  [
    'Targets & risk',
    [
      ['target', 'Performance target', 'Reach it to pass the challenge'],
      ['drawdown', 'Max drawdown', 'Total loss allowed on the account'],
      ['daily', 'Daily loss limit', 'Resets every trading day'],
    ],
  ],
  [
    'Account & payouts',
    [
      ['size', 'Account size', ''],
      ['markets', 'Markets', ''],
      ['split', 'Reward split', 'Your share once funded'],
      ['time', 'Time limit', ''],
    ],
  ],
]
function Value({ field, plan, off, change }) {
  switch (field) {
    case 'size':
      return plan.size.toLocaleString('en-US') + ' USDC'
    case 'markets':
      return (
        <>
          160+ markets <small>Up to {plan.leverage || 10}x leverage</small>
        </>
      )
    case 'split':
      return plan.split
    case 'time':
      return 'None'
    default: {
      const text = plan[field]
      return (
        <>
          {text}
          {field === 'drawdown' && (plan.trailing ? ' trailing' : ' static')}
          {text !== 'No limit' && (
            <small>
              {text
                .split(' / ')
                .map((percent) =>
                  Math.round((plan.size * parseFloat(percent)) / 100).toLocaleString('en-US'),
                )
                .join(' / ')}{' '}
              USDC
            </small>
          )}
          {field === 'daily' && plan.addOn > 0 && (
            <label>
              <input type="checkbox" checked={off} onChange={(e) => change(e.target.checked)} /> No limit
              +{money(plan.addOn)}
            </label>
          )}
        </>
      )
    }
  }
}
function buyLink(p, off) {
  const params = new URLSearchParams({ size: p.size, phase: p.type, product: p.name })
  if (p.name === 'Max' && off) params.set('noLimit', '1')
  return '/challenges?' + params
}
export function Pricing() {
  const [size, setSize] = useState(25000)
  const [phase, setPhase] = useState('1-Step')
  const [off, setOff] = useState(false)
  const [choice, setChoice] = useState('Max')
  const plans = productsFor(size, phase, off)
  const chosen = plans.find((p) => p.name === choice) || plans[0]
  return (
    <div className="ps-pricing">
      <div className="ps-offer-filters">
        <div>
          {sizes.map((s) => (
            <button key={s} aria-pressed={s === size} onClick={() => setSize(s)}>
              {s / 1000}K
            </button>
          ))}
        </div>
        <div>
          {['1-Step', '2-Step'].map((v) => (
            <button key={v} aria-pressed={v === phase} onClick={() => setPhase(v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
      <div className="ps-plan-selector">
        <label>
          One-time fee
          <select
            aria-label="Challenge product"
            value={chosen.name}
            onChange={(e) => setChoice(e.target.value)}
          >
            {plans.map((p) => (
              <option key={p.name}>{p.name}</option>
            ))}
          </select>
        </label>
      </div>
      <table className="ps-plan-table">
        <thead>
          <tr>
            <th>
              One-time fee
              <small>
                {size.toLocaleString('en-US')} USDC account · {phase}
              </small>
            </th>
            {plans.map((p) => (
              <th key={p.name} data-plan={p.name} data-picked={p.name === chosen.name}>
                <span>{p.name}</span>
                <strong>{money(p.price)}</strong>
              </th>
            ))}
          </tr>
        </thead>
        {sections.map(([group, rows]) => (
          <tbody key={group}>
            <tr className="ps-table-group">
              <th colSpan={plans.length + 1}>{group}</th>
            </tr>
            {rows.map(([field, label, note]) => (
              <tr key={field}>
                <th scope="row">
                  {label}
                  {note && <small>{note}</small>}
                </th>
                {plans.map((p) => (
                  <td key={p.name} data-plan={p.name} data-picked={p.name === chosen.name}>
                    <Value field={field} plan={p} off={off} change={setOff} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
        <tfoot>
          <tr>
            <td />
            {plans.map((p) => (
              <td key={p.name} data-plan={p.name} data-picked={p.name === chosen.name}>
                <a href={hrefFor(buyLink(p, off))}>Get Started</a>
              </td>
            ))}
          </tr>
        </tfoot>
      </table>
      <a href={hrefFor('/site/rules')}>View full trading rules →</a>
    </div>
  )
}
