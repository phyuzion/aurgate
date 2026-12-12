import { useState } from 'react'
import { Banknote, CreditCard, Wallet } from 'lucide-react'
import { Modal } from '../../ui'
import './checkout.css'

export function TrialCheckout({ onClose, activate }) {
  const [method, setMethod] = useState('card')
  const [billing, setBilling] = useState(false)
  return (
    <Modal title="Free Trial" onClose={onClose}>
      {billing ? (
        <form
          className="trial-form"
          onSubmit={(e) => {
            e.preventDefault()
            activate()
          }}
        >
          <p>Sample billing details · No charge</p>
          <div className="trial-fields">
            {[
              ['First name', 'Demo'],
              ['Last name', 'Trader'],
              ['Country', 'Demo country'],
              ['City', 'Demo city'],
              ['ZIP / Postal code', '00000'],
              ['Address line', 'Demo address'],
            ].map(([name, value]) => (
              <label key={name}>
                {name}
                <input readOnly value={value} />
              </label>
            ))}
          </div>
          <footer>
            <button type="button" onClick={() => setBilling(false)}>
              Back
            </button>
            <button className="trial-go">Create demo account</button>
          </footer>
        </form>
      ) : (
        <div className="trial-pay">
          <p>Practice checkout · No real card or wallet required.</p>
          <div className="trial-total">
            <span>Free Trial</span>
            <b>$0.00</b>
          </div>
          <div className="trial-total">
            <span>Total</span>
            <b>$0.00</b>
          </div>
          <div className="trial-methods">
            {[
              ['card', 'Demo card', 'Visa, Mastercard', CreditCard],
              ['crypto', 'Demo wallet', 'USDC and other supported tokens', Wallet],
              ['balance', 'Pay with payout balance', 'No accounts with available balance', Banknote],
            ].map(([id, title, desc, Icon]) => (
              <label key={id} className={method === id ? 'chosen' : ''}>
                <input
                  type="radio"
                  name="method"
                  checked={id === method}
                  disabled={id === 'balance'}
                  onChange={() => setMethod(id)}
                />
                <Icon size={17} />
                <span>
                  <b>{title}</b>
                  <small>{desc}</small>
                </span>
              </label>
            ))}
          </div>
          <button
            className="trial-go"
            onClick={() => (method === 'card' ? setBilling(true) : activate())}
          >
            Continue · $0.00
          </button>
        </div>
      )}
    </Modal>
  )
}
