import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { accountSize, usd } from '../data'
import { Button, Empty, IconButton, PageHeading, Panel, PanelHeading, Table } from '../ui'

export function Cart({ cart, remove, checkout }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0)
  return <>
    <PageHeading title="Cart" description="Review your evaluation selection before simulated checkout." />
    <div className="dashboard-grid">
      <Panel><PanelHeading title="Selected evaluations" />
        {!cart.length ? <Empty icon={ShoppingBag} title="Your cart is empty" action={<Button to="/challenges">Browse challenges</Button>} /> :
          <Table columns={['Product', 'Allocation', 'Price', '']} rows={cart.map(plan => ({
            key: plan.cartId, cells: [<span className="stacked"><strong>{plan.name}</strong><small>{plan.type} evaluation</small></span>, accountSize(plan.size), usd(plan.price), <IconButton icon={Trash2} label={'Remove ' + plan.name} onClick={() => remove(plan.cartId)} />],
          }))} />}
      </Panel>
      <Panel className="summary-panel"><PanelHeading title="Order summary" />
        <dl className="keyvalues"><div><dt>Subtotal</dt><dd>{usd(total)}</dd></div><div><dt>Total</dt><dd>{usd(total)}</dd></div></dl>
        <Button tone="primary" onClick={checkout} disabled={!cart.length}>Complete demo checkout <ArrowRight size={16} /></Button>
      </Panel>
    </div>
  </>
}
