import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Aperture, Bell, ChartCandlestick, ChevronDown, House, Menu, ShoppingBag, Trophy, Wallet } from 'lucide-react'
import { MobileMenu } from './MobileMenu'
import { getNotices } from '../state/notifications'
import { pages } from './navigation'
import { AccountMenu } from './AccountMenu'
import { Popover } from './Popover'
import { CartMenu, ProfileMenu, ResourceMenu, Notifications, Announcement } from './HeaderMenus'

export function Brand() {
  return <Link to="/dashboard" className="wordmark" aria-label="Aurgate home" />
}
export function Header({ workspace, pathname, onFeedback }) {
  const location=useLocation()
  const unread = getNotices(workspace.state).filter(n => !n.read).length
  const [open,setOpen]=useState('')
  const hoverTimer = useRef()
  const clearHover = () => clearTimeout(hoverTimer.current)
  useEffect(() => clearHover, [])
  const dismiss=useCallback(()=>{clearTimeout(hoverTimer.current);setOpen('')},[])
  function hoverMore(event, entering) {
    if (event.pointerType !== 'mouse') return
    clearHover()
    hoverTimer.current = setTimeout(() => {
      if (entering) setOpen('more')
      else setOpen(current => current === 'more' ? '' : current)
    }, entering ? 180 : 200)
  }
  useEffect(dismiss,[location.key,dismiss])
  const trigger=(name)=>({'data-popover-trigger':'', 'aria-expanded':open===name,onClick:()=>setOpen(open===name?'':name)})
  const routeAccount = location.pathname.match(/^\/(?:a|trade)\/([^/]+)/)?.[1] || new URLSearchParams(location.search).get('account')
  const account = workspace.state.accounts.find(a => a.id === (routeAccount || workspace.state.selectedAccount)) || workspace.state.accounts[0]
  const destinations = {
    Trade: account ? '/trade/' + account.id : '/trade',
    Analytics: account ? '/a/' + account.id + '/analytics' : '/analytics',
  }
  const navLinks = pages.map(([label, path]) => <NavLink end to={destinations[label] || path} key={path} onClick={dismiss}>{label}</NavLink>)
  const overflowLinks = pages.slice(5).map(([label,path]) => <NavLink to={path} key={path} onClick={dismiss}>{label}</NavLink>)
  const showFeedback=()=>{dismiss();onFeedback()}
  return <>
    <header className="site-header"><nav aria-label="Top bar" className="top-nav">
      <button className="mobile-menu-toggle nav-icon" aria-label="Open menu" {...trigger('mobile')}><Menu size={19}/></button><Brand/>
      <div className="nav-pages">{navLinks}<div className="nav-anchor more-anchor" onPointerEnter={e=>hoverMore(e,true)} onPointerLeave={e=>hoverMore(e,false)}>
        <button className="nav-text" {...trigger('more')} onClick={()=>{clearHover();setOpen(open==='more'?'':'more')}} onKeyDown={e=>{if(e.key==='ArrowDown'){e.preventDefault();setOpen('more');requestAnimationFrame(()=>document.querySelector('.more-anchor .resource-menu a')?.focus())}}}>More <ChevronDown size={12}/></button>
        {open==='more'&&<Popover label="More" dismiss={dismiss} className="opens-left more-popover"><div className="menu-list nav-overflow">{overflowLinks}</div><ResourceMenu dismiss={dismiss} feedback={showFeedback}/></Popover>}</div></div>
      <div className="nav-tools"><AccountMenu workspace={workspace} trigger={trigger} open={open} dismiss={dismiss}/><div className="nav-anchor"><button className="nav-icon" aria-label="Your cart" {...trigger('cart')}><ShoppingBag size={18}/>{!!workspace.state.cart.length&&<sup>{workspace.state.cart.length}</sup>}</button>
        {open==='cart'&&<Popover label="Your cart" dismiss={dismiss}><CartMenu workspace={workspace} dismiss={dismiss}/></Popover>}</div>
        <div className="nav-anchor"><button className="nav-icon" aria-label="Notifications" {...trigger('notifications')}><Bell size={17}/>{unread>0&&<sup>{unread}</sup>}</button>
        {open==='notifications'&&<Popover label="Notifications" dismiss={dismiss}><Notifications workspace={workspace}/></Popover>}</div>
        <div className="nav-anchor"><button className="nav-avatar" aria-label="Account menu" {...trigger('profile')}><Aperture size={17}/></button>
        {open==='profile'&&<Popover label="Account menu" dismiss={dismiss}><ProfileMenu workspace={workspace} open={showFeedback} dismiss={dismiss}/></Popover>}</div></div>
      {open==='mobile'&&<MobileMenu links={navLinks} dismiss={dismiss} feedback={showFeedback}/>}
    </nav>{!pathname.startsWith('/trade')&&<Announcement/>}</header>
    <nav className="mobile-tabs" aria-label="Mobile navigation">{[['Home','/dashboard',House],['Trade',destinations.Trade,ChartCandlestick],['Account',account?'/a/'+account.id:null,Wallet],['Leaderboard','/leaderboard/payouts',Trophy]].map(([label,to,Icon])=>to?<NavLink to={to} key={label}><Icon size={17}/>{label}</NavLink>:<span key={label} aria-disabled="true"><Icon size={17}/>{label}</span>)}</nav>
  </>
}
