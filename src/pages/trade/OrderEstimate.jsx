import { Pencil } from 'lucide-react'
import { usd } from '../../data'
export function OrderEstimate({ account, dollars, margin, quotePrice, side, slippage, editSlippage }) {
  return (
    <dl className="tt-lines tt-estimates">
      <div>
        <dt>Estimated Breach Price</dt>
        <dd>
          {account && dollars > 0
            ? usd(
                Math.max(
                  0,
                  quotePrice *
                    (1 +
                      ((side === 'Buy' ? -1 : 1) *
                        (account.equity - account.size * (1 - account.drawdown / 100))) /
                        dollars)
                )
              )
            : account
              ? '—'
              : 'N/A'}
        </dd>
      </div>
      <div>
        <dt>Order Value</dt>
        <dd>{dollars ? usd(dollars) : '—'}</dd>
      </div>
      <div>
        <dt>Margin Required</dt>
        <dd>{margin ? usd(margin) : account ? '—' : 'N/A'}</dd>
      </div>
      <div>
        <dt>Slippage</dt>
        <dd>
          Est: — | Max:{' '}
          <button type="button" aria-label="Max slippage" onClick={editSlippage}>
            {Number(slippage).toFixed(2)}% <Pencil size={10} />
          </button>
        </dd>
      </div>
      <div>
        <dt>Fees</dt>
        <dd>0.0450% / 0.0150%</dd>
      </div>
    </dl>
  )
}
