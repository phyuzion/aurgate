import { hrefFor } from '../../paths'
import { useState } from 'react'
import { Modal } from '../../ui'
import { number, usd } from '../../data'
import { RuleValue } from './RuleValue'

const rows = [
  { group: 'Targets & risk' },
  { key: 'target', label: 'Profit target', note: 'Reach it to pass the challenge' },
  { key: 'drawdown', label: 'Max drawdown', note: 'Total loss allowed on the account' },
  { key: 'daily', label: 'Daily loss limit', note: 'Resets every trading day' },
  { group: 'Account & payouts' },
  { key: 'size', label: 'Account size' },
  { key: 'markets', label: 'Markets' },
  { key: 'split', label: 'Profit split', note: 'Your share once funded' },
  { key: 'time', label: 'Time limit' },
]

export function ComparisonTable({
  products,
  isDemo,
  noLimit,
  setNoLimit,
  addToCart,
  startTrial,
  trialBusy = false,
}) {
  const [markets, setMarkets] = useState(false)
  const first = products[0]
  return (
    <>
      <div className="cg-scroll">
        <table className="cg-table">
          <thead>
            <tr>
              <th scope="col">
                One-time fee
                <small>
                  {number(first.size)} {first.currency} {isDemo ? 'demo account' : 'account ' + first.type}
                </small>
              </th>
              {products.map((plan) => (
                <th key={plan.name} scope="col" className={plan.name === 'Max' ? 'cg-max' : ''}>
                  <span className={'cg-badge cg-' + plan.name.split(' ')[0].toLowerCase()}>
                    {plan.name}
                  </span>
                  <strong>{isDemo ? 'Free' : usd(plan.price, 0)}</strong>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) =>
              row.group ? (
                <tr className="cg-group" key={row.group}>
                  <td colSpan={products.length + 1}>{row.group}</td>
                </tr>
              ) : (
                <tr key={row.key}>
                  <th scope="row">
                    {row.label}
                    {row.note && <small>{row.note}</small>}
                  </th>
                  {products.map((plan) => (
                    <td key={plan.name} className={plan.name === 'Max' ? 'cg-max' : ''}>
                      <RuleValue
                        rule={row.key}
                        plan={plan}
                        noLimit={noLimit}
                        setNoLimit={setNoLimit}
                        showMarkets={() => setMarkets(true)}
                      />
                    </td>
                  ))}
                </tr>
              ),
            )}
          </tbody>
          <tfoot>
            <tr>
              <td />
              {products.map((plan) => (
                <td key={plan.name} className={plan.name === 'Max' ? 'cg-max' : ''}>
                  <button
                    type="button"
                    disabled={isDemo && trialBusy}
                    className="cg-cta"
                    onClick={() => (isDemo ? startTrial() : addToCart(plan))}
                  >
                    {isDemo ? 'Start Demo' : 'Add to cart'}
                  </button>
                  {isDemo && <small>Does not count towards the points program</small>}
                </td>
              ))}
            </tr>
          </tfoot>
        </table>
      </div>
      {markets && (
        <Modal title="Markets" onClose={() => setMarkets(false)}>
          <p>
            160+ supported markets across crypto, equities, indices, commodities and FX. Leverage varies by
            instrument.
          </p>
          <a className="button" href={hrefFor("/trade")}>
            Explore markets
          </a>
        </Modal>
      )}
    </>
  )
}
