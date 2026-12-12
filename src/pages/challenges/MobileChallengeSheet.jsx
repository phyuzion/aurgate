import { hrefFor } from '../../paths'
import { offerSelection } from './offerSelection'
import { useState } from 'react'
import { BottomSheet } from '../../components/BottomSheet'
import { usd } from '../../data'
import { Modal } from '../../ui'
import { productsFor, sizes } from './catalogue'
import { ChallengeOptions } from './ChallengeOptions'
import { RuleValue } from './RuleValue'
import './mobile-catalogue.css'

const rules = [
  ['size', 'Account Size'],
  ['markets', 'Markets'],
  ['target', 'Profit Target'],
  ['drawdown', 'Max Drawdown'],
  ['drawdownType', 'Drawdown Type'],
  ['daily', 'Daily Loss Limit'],
  ['split', 'Profit Split'],
  ['time', 'Time Limit'],
]

export function MobileChallengeSheet({ onClose, addToCart, startTrial }) {
  const [initial] = useState(offerSelection)
  const [size, setSize] = useState(initial.size)
  const [phase, setPhase] = useState(initial.phase)
  const [noLimit, setNoLimit] = useState(initial.noLimit)
  const [choice, setChoice] = useState(initial.choice)
  const [markets, setMarkets] = useState(false)
  const offers = productsFor(size, phase, noLimit)
  const plan = offers.find((offer) => offer.name === choice) || offers[0]
  function chooseSize(next) {
    setSize(next)
    setNoLimit(false)
    if (!next) setPhase('1-Step')
  }
  function submit() {
    if (!size) startTrial()
    else {
      addToCart(plan)
      onClose()
    }
  }
  return (
    <BottomSheet
      title="Buy Challenge"
      onClose={onClose}
      className="mobile-catalogue"
      footer={
        <>
          <button type="button" className="mc-submit" onClick={submit}>
            {size ? 'Add to cart' : 'Start Demo'}
          </button>
          <p>
            By participating, you agree to our{' '}
            <a href={hrefFor("/site/terms")}>
              Terms
            </a>{' '}
            &amp;{' '}
            <a href={hrefFor("/site/rules")}>
              Trading Rules
            </a>
          </p>
        </>
      }
    >
      <div className="mc-content">
        <p className="mc-intro">Choose your account:</p>
        <ChallengeOptions
          label="Choose your account size"
          choices={[[0, 'Demo'], ...sizes.map((value) => [value, value / 1000 + 'K'])]}
          value={size}
          onChange={chooseSize}
        />
        <ChallengeOptions
          label="Choose account phase"
          choices={[
            ['1-Step', '1-Step'],
            ['2-Step', '2-Step'],
          ]}
          value={phase}
          disabled={!size ? '2-Step' : undefined}
          onChange={(value) => {
            setPhase(value)
            setNoLimit(false)
          }}
        />
        <div className="mc-products" role="radiogroup" aria-label="Challenge products">
          {offers.map((offer) => (
            <label
              key={offer.name}
              className={'mc-product' + (plan.name === offer.name ? ' mc-selected' : '')}
            >
              <input
                type="radio"
                name="mobile-challenge-product"
                checked={plan.name === offer.name}
                onChange={() => setChoice(offer.name)}
                aria-label={offer.name}
              />
              <span>
                <b>{offer.price ? usd(offer.price, 0) : 'Free'}</b>{' '}
                <small>{offer.price ? 'One-Time' : 'Demo'}</small>
              </span>
              <span className={'cg-badge cg-' + offer.name.split(' ')[0].toLowerCase()}>{offer.name}</span>
            </label>
          ))}
        </div>
        <dl className="mc-rules">
          {rules.map(([key, label]) => (
            <div key={key}>
              <dt>{label}</dt>
              <dd>
                <RuleValue
                  rule={key}
                  separateDrawdownType
                  plan={plan}
                  noLimit={noLimit}
                  setNoLimit={setNoLimit}
                  showMarkets={() => setMarkets(true)}
                />
              </dd>
            </div>
          ))}
        </dl>
        {!size && <p className="mc-note">Does not count towards the points program</p>}
      </div>
      {markets && (
        <Modal title="Markets" onClose={() => setMarkets(false)}>
          <p>160+ supported markets across crypto, equities, indices, commodities and FX.</p>
        </Modal>
      )}
    </BottomSheet>
  )
}
