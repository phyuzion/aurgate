import { Aperture } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { usd } from '../data'
import './profile.css'

export function PublicProfile({ profile, accounts, payouts }) {
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') === 'payouts' ? 'Payouts' : 'Accounts'
  const joined = new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' })
    .format(profile.joinedAt || accounts.find(a => a.createdAt)?.createdAt || Date.now())
  const paid = payouts.reduce((sum, payout) => sum + payout.amount, 0)
  return <section className="public-profile">
    <header><div className="public-avatar"><Aperture size={36}/></div>
      <div><h1>{profile.name}</h1><span>{profile.public ? 'PUBLIC' : 'PRIVATE'}</span><p>Joined {joined}</p></div>
    </header>
    <div className="profile-stats">
      <p><b>{usd(paid, paid ? 2 : 0)}</b>Total payouts</p><p><b>0</b>Points</p>
    </div>
    <nav role="tablist" aria-label="Profile sections">{['Accounts','Payouts'].map(item =>
      <button key={item} role="tab" aria-selected={tab === item} onClick={()=>setParams(item === 'Payouts' ? {tab:'payouts'} : {})}>{item}</button>)}</nav>
    <section role="tabpanel" aria-label={tab}>
      {tab === 'Payouts' ? (payouts.length ? payouts.map(p=><p className="profile-row" key={p.id}>{p.date}<b>{usd(p.amount)}</b></p>) : 'No payouts yet.')
        : !profile.public ? 'This Account is Private' : accounts.length ? accounts.map(a=><Link className="profile-row" key={a.id} to={'/a/'+a.id}>{a.name}<b>{usd(a.equity)}</b></Link>) : 'No accounts yet.'}
    </section>
  </section>
}
