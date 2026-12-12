import { hrefFor } from '../paths'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Trash2, X } from 'lucide-react'
import { Button, IconButton } from '../ui'
import { accountSize, usd } from '../data'
import { getNotices } from '../state/notifications'
import { resources } from './navigation'

export function ResourceMenu({ feedback, dismiss }) {
  return <div className="resource-menu">
    <div className="menu-list">
      {resources.map(([name, href]) => <a href={hrefFor(href)} key={name} target="_blank" rel="noopener noreferrer" onClick={dismiss}>
        {name}<ArrowUpRight size={16}/>
      </a>)}
      <button onClick={feedback}>Submit Feedback</button>
    </div>
    <div className="menu-list"><a href={hrefFor("/site/")}>AURGATE overview <ArrowUpRight size={16}/></a></div>
  </div>
}
export function ProfileMenu({ workspace, open, dismiss }) {
  const { state, patch } = workspace
  const links = [['View public profile','/profile'],['Payouts','/settings/payouts'],['Certificates','/settings/certificates'],['Referrals','/settings/referrals'],['Language','/settings/general'],['Theme','/settings/general'],['Settings','/settings/account'],['Trading settings','/settings/trading']]
  return <div className="menu-list">
    <Link className="profile-heading" to="/settings/account"><b>{state.profile.name}</b><small>Local demo profile</small></Link>
    {links.map(([label,to])=><Link key={label} to={to} onClick={dismiss}>{label}</Link>)}
    <a href={hrefFor("/site/faq")}>Help</a>
    <button onClick={()=>open('feedback')}>Give feedback</button>
    <button onClick={()=>{dismiss();patch({signedOut:true})}}>Log out</button>
    <div className="fine-print">{[['Privacy','privacy'],['Terms','terms'],['Funded Terms','funded-terms'],['Trading rules','rules']].map(([label,path])=><a key={path} href={hrefFor('/site/'+path)}>{label}</a>)}</div>
    <Link to="/settings/general" onClick={dismiss}>Cookie settings</Link>
  </div>
}
export function CartMenu({ workspace, dismiss }) {
  const { state, remove } = workspace
  return <div className="cart-menu"><header><b>Your cart</b><IconButton icon={X} label="Close cart" onClick={dismiss}/></header>
    {state.cart.length ? state.cart.map(item=><div className="mini-item" key={item.cartId}><span><b>{item.name} {item.type}</b><small>{accountSize(item.size)} account</small></span><b>{usd(item.price,0)}</b><IconButton icon={Trash2} label={'Remove '+item.name} onClick={()=>remove(item.cartId)}/></div>) : <div className="basket-empty"><b>Your cart is empty</b><p>Add a challenge from the catalogue to get started.</p></div>}
    {state.cart.length ? <Button to="/cart" tone="primary" onClick={dismiss}>Checkout</Button> : <Button disabled>Checkout</Button>}
    <Button to="/challenges" onClick={dismiss}>Continue shopping</Button>
  </div>
}
export function Notifications({ workspace }) {
  const { state, patch } = workspace
  const notices = getNotices(state)
  const unread = notices.some(n => !n.read)
  return <div className="cart-menu"><header><b>Notifications</b>
    <button className="plain" disabled={!unread} onClick={()=>patch({readWelcome:true, notifications:notices.map(n=>({...n,read:true}))})}>Mark all as read</button></header>
    {notices.map(n=><div className="mini-item" key={n.id}><span><b>{n.title}</b><small>{n.at ? new Date(n.at).toLocaleString() : 'Local demo'}</small></span>{!n.read && <span aria-label="Unread">•</span>}</div>)}
    <small>No more notifications</small></div>
}
export function Announcement() {
  return <div className="announcement">Simulation only · No deposits or real payouts. <Link to="/challenges?size=0">Try a $5K challenge →</Link></div>
}
