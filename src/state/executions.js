const cents = value => Math.round((value + Number.EPSILON) * 100) / 100

function adjustEquity(accounts, accountId, change) {
  return accounts.map(account => account.id === accountId
    ? { ...account, equity: cents(account.equity + change) } : account)
}
export function openOrder(current, order, now) {
  const account = current.accounts.find(a => a.id === order.account)
  if (!account || !['Trial','Evaluation','Funded'].includes(account.stage)) return current
  const reserved = current.orders.filter(o=>o.account===account.id && ['Open','Filled'].includes(o.status))
    .reduce((sum,o)=>sum+o.size/(o.leverage||1),0)
  if (!(order.size > 0 && order.price > 0 && order.leverage >= 1) || order.size/order.leverage > account.equity-reserved+1e-7) return current
  const entryFee = order.status === 'Filled' ? cents(order.size * .00045) : 0
  return { ...current, accounts:adjustEquity(current.accounts, account.id, -entryFee),
    orders:[{ ...order, entryFee, createdAt:now, filledAt:order.status==='Filled'?now:null },...current.orders] }
}
export function updateLimit(current, id, status, now) {
  const order=current.orders.find(o=>o.id===id && o.status==='Open')
  if (!order || !['Cancelled','Filled'].includes(status)) return current
  const entryFee=status==='Filled'?cents(order.size*.00015):0
  return { ...current, accounts:adjustEquity(current.accounts,order.account,-entryFee),
    orders:current.orders.map(o=>o.id===id?{...o,status,entryFee,filledAt:status==='Filled'?now:null}:o) }
}
export function closePosition(current, id, exitPrice, percent, partialId, now) {
  const order=current.orders.find(o=>o.id===id && o.status==='Filled')
  if(!order || !Number.isFinite(exitPrice) || exitPrice<=0 || !(percent>0&&percent<=100)) return current
  const part=percent/100
  const quantity=(order.quantity??order.size/order.price)*part
  const size=order.size*part
  const pnl=cents(quantity*(exitPrice-order.price)*(order.side==='Buy'?1:-1))
  const exitFee=cents(quantity*exitPrice*.00045)
  const entryFee=cents((order.entryFee||0)*part)
  const closed={...order,entryOrderId:order.entryOrderId||id,id:part===1?id:partialId,status:'Closed',size,quantity,pnl,entryFee,exitFee,exitPrice,closedAt:now}
  const remaining={...order,entryOrderId:order.entryOrderId||id,size:order.size-size,quantity:(order.quantity??order.size/order.price)-quantity,entryFee:cents((order.entryFee||0)-entryFee)}
  return {...current,orders:current.orders.flatMap(o=>o.id!==id?[o]:part===1?[closed]:[closed,remaining]),
    accounts:adjustEquity(current.accounts,order.account,pnl-exitFee)}
}
