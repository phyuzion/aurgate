import { hrefFor } from '../../paths'
import { offerSelection } from './offerSelection'
import { useRef, useState, useEffect } from 'react'
import { number, usd } from '../../data'
import { sizes, productsFor } from './catalogue'
import { ComparisonTable } from './ComparisonTable'
import { ChallengeGuide } from './ChallengeGuide'
import './challenges.css'
import { ChallengeOptions as Options } from './ChallengeOptions'

export function Challenges({ accounts = [], addToCart, startTrial }) {
  const [initial] = useState(offerSelection)
  const [size, setSize] = useState(initial.size)
  const [phase, setPhase] = useState(initial.phase)
  const [noLimit, setNoLimit] = useState(initial.noLimit)
  const comparison = useRef(null)
  useEffect(() => {
    if (initial.size === 0) comparison.current?.scrollIntoView({block:'center'})
  }, [initial.size])
  const capital = accounts
    .filter((a) => ['Evaluation', 'Funded'].includes(a.stage))
    .reduce((sum, a) => sum + a.size, 0)
  function chooseSize(s) {
    setSize(s)
    setNoLimit(false)
    if (!s) setPhase('1-Step')
  }
  function showFeatured() {
    chooseSize(50000)
    setPhase('1-Step')
    comparison.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  return (
    <div className="cg-page">
      <div className="cg-intro">
        <h1>Choose your next challenge</h1>
        <p>Pick your path to funding or practice your strategy with a demo account.</p>
      </div>
      <div className="cg-highlights">
        <div>
          <strong>Up to $200K</strong>
          <small>Funded Accounts</small>
        </div>
        <div>
          <strong>80%</strong>
          <small>Profit Split</small>
        </div>
        <a href={hrefFor("/site/universe")}>
          <strong>
            160+ <i>₿</i>
            <i>Ξ</i>
            <i>◈</i>
          </strong>
          <small>Supported Assets &amp; Predictions</small>
        </a>
      </div>
      <div className="cg-capital">
        Active capital <b>{usd(capital, 0)}</b> / $200,000
        <meter
          min="0"
          max="200000"
          value={Math.min(capital, 200000)}
          aria-label={'Active capital ' + number(capital)}
        />
      </div>
      <section className="cg-feature">
        <div>
          <h2>$50K Silver 1-Step Max</h2>
          <p>The fastest way to our biggest account.</p>
        </div>
        <button onClick={showFeatured}>View Challenge</button>
      </section>
      <div ref={comparison} className="cg-selector">
        <Options
          label="Choose your account size"
          choices={[[0, 'Demo'], ...sizes.map((s) => [s, s / 1000 + 'K'])]}
          value={size}
          onChange={chooseSize}
        />
        <Options
          label="Choose account phase"
          choices={[
            ['1-Step', '1-Step'],
            ['2-Step', '2-Step'],
          ]}
          disabled={size === 0 ? '2-Step' : undefined}
          value={phase}
          onChange={(v) => {
            setPhase(v)
            setNoLimit(false)
          }}
        />
      </div>
      <ComparisonTable
        products={productsFor(size, phase, noLimit)}
        isDemo={!size}
        noLimit={noLimit}
        setNoLimit={setNoLimit}
        addToCart={addToCart}
        startTrial={startTrial}
      />
      <p className="cg-terms">
        By participating, you agree to our{' '}
        <a href={hrefFor("/site/terms")}>
          Terms
        </a>{' '}
        &amp;{' '}
        <a href={hrefFor("/site/rules")}>
          Trading Rules
        </a>
      </p>
      <ChallengeGuide />
    </div>
  )
}
