import { ArrowDownUp, ArrowRight, ShieldCheck, Target, Wallet } from 'lucide-react'
import { useParams } from 'react-router-dom'
import { Curve, equityHistory } from '../components/Charts'
import { accountSize, usd } from '../data'
import { Button, Change, ChartSlot, Empty, PageHeading, Panel, PanelHeading } from '../ui'
import { Metric } from '../components/Metric'

export function Account({ accounts, orders, advance, verified }) {
  const { id } = useParams()
  const account = accounts.find(entry => entry.id === id)
  if (!account) return <Empty title="Account unavailable" action={<Button to="/">Back to overview</Button>} />
  const gain = (account.equity / account.size - 1) * 100
  const canTrade = ['Evaluation', 'Funded', 'Trial'].includes(account.stage)
  return <>
    <PageHeading title={account.name} description={account.id + ' · ' + accountSize(account.size) + ' simulated allocation'}
      action={<div className="actions">
        {['Evaluation', 'Trial'].includes(account.stage) && <Button onClick={() => advance(account.id)}>Simulate {account.phases.length > 1 ? 'phase pass' : 'passing evaluation'}</Button>}
        {account.stage === 'Passed' && (verified
          ? <Button tone="primary" onClick={() => advance(account.id)}>Activate funded account</Button>
          : <Button tone="primary" to="/settings/security">Complete identity checklist</Button>)}
        {canTrade && <Button to={'/trade?account=' + account.id} tone="primary">Open terminal <ArrowRight size={16} /></Button>}
      </div>} />
    <div className="metrics-grid">
      <Metric label="Current equity" value={usd(account.equity)} icon={Wallet} />
      <Metric label="Account return" value={<Change value={gain} />} icon={ArrowDownUp} />
      <Metric label="Daily loss limit" value={account.daily == null ? 'No limit' : account.daily + '%'} description={account.daily == null ? undefined : usd(account.size * account.daily / 100)} icon={ShieldCheck} />
      <Metric label="Drawdown floor" value={usd(account.size * (1 - account.drawdown / 100))} description={account.drawdown + '% from starting balance'} icon={Target} />
    </div>
    <Panel><PanelHeading title="Account equity" description={account.target ? 'Evaluation target ' + account.target + '% · ' + account.stage : account.stage} /><Curve values={equityHistory(orders.filter(o=>o.account===id),account.equity)} label="Account equity" /></Panel>
  </>
}
