import { useState } from 'react'
import { Button, Modal, Table } from '../../../ui'
import { usd } from '../../../data'
import { Group } from '../Controls'

export function PurchaseHistory({ state }) {
  const [receipt, setReceipt] = useState(null)
  return (
    <Group title="Payments" description="Your challenge purchase history.">
      <Table
        columns={['Date', 'Challenge', 'Amount', '']}
        empty="No purchases yet"
        rows={state.purchases.map((item) => ({
          key: item.id,
          cells: [
            item.date,
            item.name,
            usd(item.price),
            <Button onClick={() => setReceipt(item)}>Receipt</Button>,
          ],
        }))}
      />
      {receipt && (
        <Modal title="Demo receipt" onClose={() => setReceipt(null)}>
          <p>
            {receipt.name} · {usd(receipt.price)} · {receipt.date}
          </p>
          <code>{receipt.id}</code>
        </Modal>
      )}
    </Group>
  )
}
