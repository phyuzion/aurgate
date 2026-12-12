import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronsUpDown } from 'lucide-react'
import { Popover } from './Popover'
import { usd, accountSize } from '../data'

export function AccountMenu({workspace, trigger, open, dismiss}) {
  const {state, actions}=workspace
  const location=useLocation(), navigate=useNavigate()
  const trading=location.pathname.startsWith('/trade')
  const analytics=location.pathname.startsWith('/a/')||location.pathname==='/analytics'
  const id=new URLSearchParams(location.search).get('account')||location.pathname.match(/^\/(?:a|trade)\/([^/]+)/)?.[1]||state.selectedAccount
  const account=state.accounts.find(a=>a.id===id)||(trading||analytics?state.accounts[0]:undefined)
  if (!state.accounts.length) return null
  function choose(a) {
    actions.selectAccount(a?.id||'')
    if(trading&&a)navigate('/trade/'+a.id+'?market='+(new URLSearchParams(location.search).get('market')||'BTC-USDC'))
    else if(analytics&&a)navigate('/a/'+a.id+(location.pathname==='/analytics'?'/analytics':location.pathname.split('/').slice(3).map(s=>'/'+s).join('')))
    else if(!a)navigate('/dashboard')
    dismiss()
  }
  return <>{account&&(trading||analytics)&&<div className="header-equity"><span>Equity<b>{usd(account.equity)}</b></span><span>To Target<b>{usd(Math.max(0,account.size*(1+(account.target||0)/100)-account.equity))}</b></span></div>}
    <div className="nav-anchor"><button className="nav-account" {...trigger('accounts')}>{account?accountSize(account.size).replace('$','')+'  '+(account.stage==='Funded'?'FUNDED':'EVAL'):'All accounts'} <ChevronsUpDown size={13}/></button>
    {open==='accounts'&&<Popover label="Switch account" dismiss={dismiss}><div className="menu-list"><button onClick={()=>choose(null)}>All accounts</button>{state.accounts.map(a=><button key={a.id} onClick={()=>choose(a)}>{a.name}<small>{usd(a.equity)}</small></button>)}</div></Popover>}</div></>
}
