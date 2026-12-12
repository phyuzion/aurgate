import { useState } from 'react'
import { Modal, Segments } from '../ui'
import { usd } from '../data'

export function ClosePosition({ order, settle, onClose }) {
  const [price,setPrice]=useState(String(order.price))
  const [amount,setAmount]=useState(0)
  const coin=order.market.split('/')[0]
  return <Modal title={'Close '+coin+' '+(order.side==='Buy'?'Long':'Short')} onClose={onClose}>
    <p>{coin} · Entry {usd(order.price)} · Position value {usd(order.size)}</p>
    <form className="settings-form" onSubmit={event=>{event.preventDefault();if(amount>0&&Number(price)>0)settle(Number(price),amount)}}>
      <label>Close amount · {amount}%<input aria-label="Close amount" type="range" min="0" max="100" value={amount} onChange={e=>setAmount(Number(e.target.value))}/></label>
      <Segments label="Close percentage" items={['25%','50%','75%','100%']} value={amount+'%'} onChange={v=>setAmount(parseInt(v,10))}/>
      <label>Simulated exit price (USD)<input type="number" min="0.000001" step="any" required value={price} onChange={event=>setPrice(event.target.value)} /></label>
      <button type="submit" className="button button-primary" disabled={!amount||Number(price)<=0}>Confirm</button>
    </form>
  </Modal>
}
