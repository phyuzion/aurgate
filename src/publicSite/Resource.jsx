import { useState } from 'react'
import { Link } from 'react-router-dom'
import { hrefFor } from '../paths'
import { productsFor, sizes } from '../pages/challenges/catalogue'
import { demoPortfolio } from '../state/sample'
import { usd } from '../data'
import { Pricing } from './Pricing'
import { collections } from './faq/collections'
import { FaqCollection } from './faq/FaqCollection'

const stories = {
  '1-step-max': [
    'One step to Max',
    'Select Max in the comparison table and choose a size. A $25K example has a $2,500 target and a $1,250 overall loss limit. Toggle the daily limit to compare the example fees.',
  ],
  'are-perps-prop-firms-legit': [
    'Reading a prop challenge',
    'Check how daily losses are measured, what resets at each stage and whether evaluation gains count toward a payout. The simulator keeps practice gains separate from eligible funded gains.',
  ],
  'best-perps-prop-firms': [
    'Comparing challenge plans',
    'Start with the maximum loss you want to practice managing. Then compare the target, total drawdown and daily cap at the same account size.',
  ],
  'futures-vs-perps-prop-firm': [
    'Futures and perpetuals',
    'In the simulator, perpetual contracts stay open until you close them. Explore the Funding History and Trading Hours tabs to see how holding a position differs from simply tracking its price.',
  ],
  'max-vs-vest': [
    'Max and Classic',
    'A $25K Max plan shows a 5% drawdown limit, while the Classic example shows 6%. The size is identical, but the simulated loss budgets differ by $250.',
  ],
  'perps-prop-firm': [
    'Inside a simulated evaluation',
    'Choose your plan, place a practice order and open Analytics. Compare your equity to the loss limit before trying a second position.',
  ],
  'aurgate-proof-of-trader': [
    'A record of your trading',
    'After closing a position, open Analytics and select Trades. Export the history and compare the entry fee, exit fee and net result with the change in equity.',
  ],
  'tradingview-advanced-charts': [
    'Reading the terminal',
    'Hover over the example candles for open, high, low and close prices. Change the interval or instrument to explore a different sample series. The chart is illustrative.',
  ],
}
const notes = {
  privacy: [
    'Privacy',
    'Your simulated portfolio, preferences and support drafts stay in this browser. Clearing site data resets them. The hosting provider may log network requests. Use fictional details only.',
  ],
  terms: [
    'Demo terms',
    'This interactive prototype does not execute real trades, accept deposits, provide investment advice or promise funding. All plan fees are examples.',
  ],
  'affiliate-terms': [
    'Referral preview',
    'Referral codes, clicks and commissions are simulated. No affiliate agreement or payment is created.',
  ],
  'funded-terms': [
    'Funded demo',
    'The funded account illustrates profit sharing. Its balance is virtual and cannot be transferred, spent or withdrawn.',
  ],
  'risk-disclaimer': [
    'Risk disclosure',
    'The simulated market does not model every risk or execution condition. Practice results do not predict real trading results.',
  ],
  'cookie-notice': [
    'Browser storage',
    'The demo saves practice data in local storage. You can change preferences in Settings → General.',
  ],
  support: [
    'Demo support',
    'Search the Help Center for answers or use the chat bubble to explore the local message composer. Messages stay on this device.',
  ],
  brand: [
    'AURGATE',
    'Aurum means gold. Gate represents the transition from evaluation to a funded simulation. The open arch inside the A connects those two ideas.',
  ],
  builders: [
    'Build a strategy',
    'Explore the example API and order types. The sandbox uses sample data and never accepts live API keys.',
  ],
  grant: [
    'Builder grants',
    'This concept shows how developers could explore a trading challenge. Applications and financial awards are not available in this demo.',
  ],
  changelog: [
    'Release notes',
    'Demo 1.0 · Practice orders, account switching, simulated payouts, an interactive candlestick chart and a searchable help center.',
  ],
}
function Directory({ entries }) {
  return (
    <div className="ag-index">
      {entries.map(([title, path]) => (
        <Link key={path} to={'/site/' + path}>
          {title}
          <span>↗</span>
        </Link>
      ))}
    </div>
  )
}
function Rules() {
  const [size, setSize] = useState(25000)
  const [phase, setPhase] = useState('1-Step')
  return (
    <>
      <div className="ag-actions">
        <select value={size} aria-label="Account size" onChange={(e) => setSize(+e.target.value)}>
          {sizes.map((s) => (
            <option value={s} key={s}>
              {usd(s, 0)}
            </option>
          ))}
        </select>
        {['1-Step', '2-Step'].map((p) => (
          <button key={p} aria-pressed={p === phase} onClick={() => setPhase(p)}>
            {p}
          </button>
        ))}
      </div>
      <div className="ag-rules">
        {productsFor(size, phase, false).map((plan) => (
          <article key={plan.name}>
            <h2>{plan.name}</h2>
            <p>
              Profit target <b>{plan.target}</b>
            </p>
            <p>
              Max drawdown <b>{plan.drawdown}</b>
            </p>
            <p>
              Daily loss <b>{plan.daily}</b>
            </p>
            <a href={hrefFor('/challenges?' + new URLSearchParams({ size, phase, product: plan.name }))}>
              View challenge →
            </a>
          </article>
        ))}
      </div>
      <FaqCollection collection={collections.find((c) => c.path === '/faq/rules')} />
    </>
  )
}
function Report() {
  const [stage, choose] = useState('All')
  const [portfolio] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('aurgate.workspace.v1')) || demoPortfolio()
    } catch {
      return demoPortfolio()
    }
  })
  const accounts = portfolio.accounts.filter((a) => stage === 'All' || a.stage === stage)
  const closed = portfolio.orders.filter(
    (o) => o.status === 'Closed' && accounts.some((a) => a.id === o.account),
  )
  return (
    <>
      <p>Local sample activity · No live transfers or third-party accounts.</p>
      <div className="ag-actions">
        {['All', 'Trial', 'Evaluation', 'Funded'].map((t) => (
          <button key={t} aria-pressed={stage === t} onClick={() => choose(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="ag-rules">
        {[
          ['Accounts', accounts.length],
          ['Virtual equity', usd(accounts.reduce((s, a) => s + a.equity, 0))],
          ['Closed trades', closed.length],
        ].map(([k, v]) => (
          <article key={k}>
            <small>{k}</small>
            <h2>{v}</h2>
          </article>
        ))}
      </div>
      <Directory
        entries={[
          ['How the numbers work', 'faq/transparency'],
          ['Payouts explained', 'faq/payouts'],
        ]}
      />
    </>
  )
}
function Playground({ path }) {
  const [endpoint, setEndpoint] = useState('/accounts')
  const [response, show] = useState('')
  const samples = {
    '/accounts': demoPortfolio().accounts,
    '/health': { status: 'simulation' },
    '/markets': ['BTC', 'ETH', 'SOL'],
  }
  const lang = path.includes('python') ? 'Python' : path.includes('javascript') ? 'JavaScript' : 'HTTP'
  const snippet =
    lang === 'Python'
      ? 'demo.get("' + endpoint + '")'
      : lang === 'JavaScript'
        ? 'await demo.get("' + endpoint + '")'
        : 'GET ' + endpoint + ' HTTP/1.1'
  return (
    <>
      <p>Sample requests run in your browser. No API credentials are needed.</p>
      <Directory
        entries={[
          ['Reference', 'developers'],
          ['JavaScript SDK', 'developers/javascript-sdk'],
          ['Python SDK', 'developers/python-sdk'],
        ]}
      />
      <div className="ag-actions">
        {Object.keys(samples).map((s) => (
          <button
            key={s}
            aria-pressed={endpoint === s}
            onClick={() => {
              setEndpoint(s)
              show('')
            }}
          >
            {s}
          </button>
        ))}
      </div>
      <pre>{snippet}</pre>
      <button className="ag-gold" onClick={() => show(JSON.stringify(samples[endpoint], null, 2))}>
        Run example
      </button>
      {response && <pre role="status">{response}</pre>}
    </>
  )
}
export function Resource({ path }) {
  const [, section, slug] = path.split('/')
  const blog = ['blog', 'learn'].includes(section)
  const docs = ['developers', 'docs'].includes(section)
  const report = ['transparency', 'facts'].includes(section)
  const story =
    stories[slug?.replace('propr', 'aurgate')] ||
    (section === 'learn' && slug ? stories['futures-vs-perps-prop-firm'] : null)
  const [title, body] = story ||
    notes[section] || [
      docs
        ? 'Developer sandbox'
        : report
          ? 'Transparency'
          : blog
            ? 'Trading journal'
            : section === 'hiring'
              ? (slug || 'Careers').replaceAll('-', ' ')
              : section === 'max'
                ? 'Max challenges'
                : 'Trading rules',
    ]
  return (
    <section className="ag-resource">
      <Link to="/site/">← AURGATE</Link>
      <h1>{title}</h1>
      {body && <p>{body}</p>}
      {section === 'brand' && (
        <a href={hrefFor('/brand/aurgate.svg')} download>
          <img width="132" alt="Download Aurgate symbol" src={hrefFor('/brand/aurgate.svg')} />
        </a>
      )}
      {section === 'rules' && <Rules />}
      {section === 'max' && <Pricing />}
      {report && <Report />}
      {docs && <Playground path={path} />}
      {blog && !story && (
        <Directory entries={Object.entries(stories).map(([key, [name]]) => [name, 'blog/' + key])} />
      )}
      {section === 'hiring' &&
        (slug ? (
          <p>Role preview only. Applications are closed in this demo.</p>
        ) : (
          <Directory
            entries={['affiliate-manager', 'quant-risk', 'software-engineer', 'solana-engineer'].map(
              (k) => [k.replaceAll('-', ' '), 'hiring/' + k],
            )}
          />
        ))}
      <div className="ag-actions">
        <a className="ag-gold" href={hrefFor('/dashboard')}>
          Open workspace ↗
        </a>
        <Link to="/site/faq">Help Center</Link>
      </div>
    </section>
  )
}
