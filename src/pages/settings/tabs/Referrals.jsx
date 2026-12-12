import { useState } from 'react'
import { Button, ChartSlot, Segments } from '../../../ui'
import { Group, Verify } from '../Controls'
import { downloadFile } from '../download'

function History({ title }) {
  const [range, setRange] = useState('7D')
  return (
    <Group
      title={title}
      action={
        <Segments label={title + ' period'} items={['7D', '30D', 'All']} value={range} onChange={setRange} />
      }
    >
      <ChartSlot title={title + ' chart'} description={range + ' · No referral activity'} />
    </Group>
  )
}
export function Referrals({ state, actions }) {
  const code = state.preferences.referralCode
  const [copied, setCopied] = useState(false)
  return (
    <>
      <div className="prefs-refer-banner">
        <h3>Earn 5% on every challenge purchase</h3>
        <p>Share your referral link to earn a commission on challenge purchases.</p>
      </div>
      <div className="prefs-stats">
        {[
          ['Commission rate', '5%'],
          ['Total referral earnings', '$0.00'],
          ['Available to claim', '$0.00'],
          ['Total signups', '0'],
          ['Purchases', '0'],
          ['Volume', '$0.00'],
          ['Conversion rate', '0.0%'],
        ].map(([label, value]) => (
          <div key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
            {label === 'Available to claim' && !state.verified && (
              <Verify short state={state} actions={actions} />
            )}
          </div>
        ))}
      </div>
      <History title="Referral History" />
      <History title="Earnings history" />
      <Group
        title="Referral link"
        description={code || 'Generate a referral code to start sharing.'}
        action={
          code ? (
            <Button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(code)
                  setCopied(true)
                } catch {
                  setCopied(false)
                }
              }}
            >
              {copied ? 'Copied' : 'Copy code'}
            </Button>
          ) : (
            <Button
              onClick={() =>
                actions.preference('referralCode', 'DEMO-' + crypto.randomUUID().slice(0, 8).toUpperCase())
              }
            >
              Generate code
            </Button>
          )
        }
      />
      <Group
        title="Activity"
        action={
          <Button onClick={() => downloadFile('referral-activity.csv', 'Date,Activity,Amount\n', 'text/csv')}>
            Export CSV
          </Button>
        }
      >
        <p>No activity yet</p>
      </Group>
    </>
  )
}
