const steps = [
  ['Complete a challenge', 'Reach the profit target within your chosen risk limits.'],
  ['Get verified', 'Complete identity verification to unlock payouts.'],
  ['Become a funded trader', 'Trade the funded allocation and keep your share of profits.'],
  ['Receive your payouts', 'Request a reward in USDC.'],
]

const answers = [
  [
    'What is a crypto prop firm?',
    'A trading evaluation measures your results against a profit target and loss limits. Qualified traders can access a funded account and earn a share of its profits.',
  ],
  [
    'How does Aurgate work?',
    'Select an account size and challenge. Pass each required phase, complete verification, and start trading a funded account.',
  ],
  [
    'Do crypto prop firms use real money?',
    'Trading takes place in a simulated account. Rewards depend on eligible funded-account profits.',
  ],
  [
    'Do I need to deposit my own capital?',
    'Each paid evaluation has a one-time fee. You can also start with a free demo.',
  ],
  ['How much funded capital can I get?', 'The catalogue offers allocations up to $200,000.'],
  [
    'What can I trade on Aurgate?',
    'Use the market selector in Trade to explore the instruments available for the account.',
  ],
  [
    'What are Aurgate’s rules?',
    'Each offer lists the phase target, maximum drawdown and daily loss limit. Open Trading Rules for the full terms.',
  ],
  ['Is there a consistency rule?', 'Review the applicable product rules before selecting a challenge.'],
  [
    'What is the reward split?',
    'The funded products in this comparison offer an 80% share. Free Trial accounts have no funding.',
  ],
  ['How fast are payouts?', 'Requests and payout history are available in the account’s Payouts section.'],
  [
    'What happens if I hit a loss limit?',
    'A breach ends the challenge. Your account shows the applicable daily and overall limits.',
  ],
  [
    'Can I use trading algos or agents?',
    'See the trading rules for permitted strategies and the Developer tab for available API tools.',
  ],
  [
    'Are payments sent onchain?',
    'This demo runs in your browser. No real funds or onchain transactions are involved.',
  ],
]

export function ChallengeGuide() {
  return (
    <>
      <div className="cg-steps">
        {steps.map(([title, text], i) => (
          <article key={title}>
            <small>0{i + 1}</small>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <section className="cg-faq">
        <small>Knowledge</small>
        <h2>Frequently Asked Questions</h2>
        {answers.map(([q, a], i) => (
          <details key={q} name="challenge-faq" open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>
    </>
  )
}
