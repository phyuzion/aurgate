import { useRef, useState, useSyncExternalStore } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { Header, Brand } from './shell/Header'
import { SupportWidget } from './publicSite/overlays/SupportWidget'
import { readConsent } from './publicSite/overlays/consent'
import './publicSite/overlays/overlays.css'
import { FeedbackDialog } from './shell/FeedbackDialog'
import { AppRoutes } from './AppRoutes'
import { Settings } from './pages/settings/Settings'
import { useWorkspace } from './state/useWorkspace'
import { ClosePosition } from './components/ClosePosition'
import { Button, IconButton, Modal } from './ui'
import { TrialCheckout } from './pages/checkout/TrialCheckout'
import { MobileChallengeSheet } from './pages/challenges/MobileChallengeSheet'
import { PurchaseSuccess } from './pages/checkout/PurchaseSuccess'
import { usd } from './data'

const compactScreen = window.matchMedia('(max-width: 860px)')
function watchCompactScreen(listener) {
  compactScreen.addEventListener('change', listener)
  return () => compactScreen.removeEventListener('change', listener)
}

function watchConsent(listener) {
  window.addEventListener('storage', listener)
  return () => window.removeEventListener('storage', listener)
}
const allowsChat = () => readConsent()?.functionality !== false

export function App() {
  const chatAllowed = useSyncExternalStore(watchConsent, allowsChat)
  const workspace = useWorkspace()
  const {state,patch,flash,pendingClose,pendingOrder} = workspace
  const location = useLocation()
  const navigate = useNavigate()
  const background = useRef('/dashboard')
  const lastPage = useRef('/dashboard')
  const section = location.pathname.match(/^\/settings(?:\/([^/]+))?\/?$/)
  const compact = useSyncExternalStore(watchCompactScreen, () => compactScreen.matches)
  const buying = compact && (location.pathname === '/challenges' || new URLSearchParams(location.search).get('dialog') === 'buy_challenge')
  if (!section && !buying) background.current = location.pathname + location.search
  if (!section && location.pathname !== '/challenges' && !buying) lastPage.current = location.pathname + location.search
  const underlay = buying ? lastPage.current : background.current
  const [trialPayment,setTrialPayment]=useState(false)
  const [created,setCreated]=useState(null)
  const [feedbackOpen, setFeedbackOpen] = useState(false)
  if(state.signedOut) return <div className="sign-in"><section className="sign-in-card"><Brand/><h1>Trading workspace</h1><p>Open your local demo account.</p><Button onClick={()=>{patch({signedOut:false});navigate('/dashboard')}}>Continue with demo</Button></section></div>
  return <div className="propp-app">
    <Header workspace={workspace} pathname={underlay.split('?')[0]} onFeedback={()=>setFeedbackOpen(true)}/>
    <main className={'screen screen-'+underlay.split(/[/?]/)[1]}><AppRoutes key={underlay.split("?")[0] === "/challenges" ? underlay : "workspace"} workspace={{...workspace, startTrial:()=>setTrialPayment(true)}} location={section||buying?underlay:location}/></main>
    {buying&&<MobileChallengeSheet onClose={()=>navigate(underlay,{replace:true})} addToCart={workspace.addToCart} startTrial={()=>setTrialPayment(true)}/>}
    {section&&<Settings state={state} actions={workspace.actions} sectionOverride={section[1]||'account'} onClose={()=>navigate(background.current,{replace:true})}/>}
    {state.preferences.feedbackWidget!==false && chatAllowed && <SupportWidget/>}
    {feedbackOpen && <FeedbackDialog dismiss={()=>setFeedbackOpen(false)} flash={flash} profile={state.profile}/>}
    {trialPayment&&<TrialCheckout onClose={()=>setTrialPayment(false)} activate={()=>{const account=workspace.startTrial();setTrialPayment(false);setCreated(account)}}/>}
    {created&&<PurchaseSuccess account={created} onClose={()=>setCreated(null)}/>}
    {pendingClose&&<ClosePosition order={pendingClose} settle={workspace.settlePosition} onClose={()=>workspace.setPendingClose(null)}/>}
    {pendingOrder&&<Modal title="Confirm simulated order" onClose={()=>workspace.setPendingOrder(null)}><p>{pendingOrder.side} {usd(pendingOrder.size)} · {pendingOrder.market}</p><Button onClick={()=>{workspace.recordOrder(pendingOrder);workspace.setPendingOrder(null)}}>Confirm order</Button></Modal>}
    {workspace.notice&&<div className="toast" role="status">{workspace.notice.message}<IconButton icon={X} label="Dismiss message" onClick={()=>workspace.setNotice(null)}/></div>}
  </div>
}
