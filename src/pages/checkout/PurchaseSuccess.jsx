import { useEffect, useRef } from 'react'
import { Aperture, Check, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function PurchaseSuccess({account,onClose}) {
  const ref=useRef(null)
  useEffect(()=>{const el=ref.current;el.showModal();return()=>el.close()},[])
  return <dialog className="purchase-success" ref={ref} aria-label="Your purchase has been successfully processed!" onCancel={e=>{e.preventDefault();onClose()}}><div className="purchase-result">
    <span className="purchase-check"><Check size={24}/></span><h2>Your purchase has been<br/>successfully processed!</h2><p>Your practice account is ready. Start trading to track your stage 1 objectives.</p>
    <section><header><Aperture/><span>PAPER TRADING</span><b>ACTIVE</b></header><h3>{account.name}</h3><div className="trial-gauges">{[['Profit Target',account.target],['Drawdown Used',account.drawdown],['Daily Loss Limit',account.daily]].map(([label,max])=><div key={label}><i/><small>{label}</small><strong>0.0% <em>/ {max??'—'}%</em></strong></div>)}</div>
      <Link to={'/trade?account='+account.id} onClick={onClose}>Trade Now</Link></section>
    <button onClick={onClose}>Go back to Dashboard <ChevronRight size={15}/></button>
  </div></dialog>
}
