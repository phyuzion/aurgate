import { useEffect, useRef } from 'react'
import { hrefFor } from '../../paths'
import { Check, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PurchaseSuccess({ account, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      className="purchase-success"
      ref={ref}
      aria-label="Your demo account is ready"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      <div className="purchase-result">
        <span className="purchase-check">
          <Check size={24} />
        </span>
        <h2>Your demo account is ready.</h2>
        <p>Practice with 5,000 virtual USDC. No payment was taken.</p>
        <section>
          <header>
            <img width="26" src={hrefFor('/brand/aurgate.svg')} alt="AURGATE" />
            <span>PAPER TRADING</span>
            <b>ACTIVE</b>
          </header>
          <h3>{account.name}</h3>
          <div className="trial-gauges">
            {[
              ['Profit Target', account.target],
              ['Drawdown Used', account.drawdown],
              ['Daily Loss Limit', account.daily],
            ].map(([label, max]) => (
              <div key={label}>
                <i />
                <small>{label}</small>
                <strong>
                  0.0% <em>/ {max ?? '—'}%</em>
                </strong>
              </div>
            ))}
          </div>
          <Link to={'/trade?account=' + account.id} onClick={onClose}>
            Trade Now
          </Link>
        </section>
        <button onClick={onClose}>
          Go back to Dashboard <ChevronRight size={15} />
        </button>
      </div>
    </dialog>
  )
}
