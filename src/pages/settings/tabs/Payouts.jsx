import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Modal, Table } from '../../../ui'
import { usd } from '../../../data'
import { Group, Verify } from '../Controls'

export function Payouts({ state, actions }) {
  const [selected, setSelected] = useState('')
  const [linking, setLinking] = useState(false)
  const [network, setNetwork] = useState('Ethereum')
  const accounts = state.accounts.filter((entry) => entry.stage === 'Funded')
  const funded =
    accounts.find((entry) => entry.id === selected) ||
    accounts.find((entry) => entry.equity > entry.size) ||
    accounts[0]
  const eligible = funded ? Math.max(0, Math.round((funded.equity - funded.size) * funded.split) / 100) : 0
  const inUse = state.orders.some(
    (order) => order.account === funded?.id && ['Open', 'Filled'].includes(order.status),
  )
  const wallets = state.preferences.demoWallets || []
  return (
    <>
      <Group
        title="Identity Verification (KYC)"
        description="Complete verification to unlock withdrawals."
        action={<Verify state={state} actions={actions} />}
      />
      <Group title="Linked Wallets" action={<Button onClick={() => setLinking(true)}>Link Wallet</Button>}>
        <Table
          columns={['Address', 'Ecosystem', '']}
          empty="No wallets linked yet"
          rows={wallets.map((wallet) => ({
            key: wallet,
            cells: [
              'Demo wallet',
              wallet,
              <Button
                onClick={() =>
                  actions.preference(
                    'demoWallets',
                    wallets.filter((item) => item !== wallet),
                  )
                }
              >
                Unlink
              </Button>,
            ],
          }))}
        />
      </Group>
      {funded && (
        <Group
          title="Available demo reward"
          description={usd(eligible)}
          action={
            <Button
              disabled={!state.verified || eligible < 20 || inUse}
              onClick={() => actions.requestPayout(funded.id)}
            >
              Request demo payout
            </Button>
          }
        >
          {accounts.length > 1 && (
            <label className="prefs-field">
              Funded account
              <select value={funded.id} onChange={(e) => setSelected(e.target.value)}>
                {accounts.map((entry) => (
                  <option key={entry.id} value={entry.id}>
                    {entry.name} · {entry.id}
                  </option>
                ))}
              </select>
            </label>
          )}
          {inUse && <Link to={'/trade?account=' + funded.id}>Close positions and cancel open orders</Link>}
        </Group>
      )}
      <Group
        title="Payout History"
        description={
          'Total earned from funded accounts: ' +
          usd(state.payouts.reduce((sum, item) => sum + item.amount, 0))
        }
      >
        <Table
          columns={['Date', 'Type', 'Requested', 'Received', 'Status', 'Transaction']}
          empty="No payouts yet"
          rows={state.payouts.map((item) => ({
            key: item.id,
            cells: [item.date, 'Funded', usd(item.amount), usd(item.amount), item.status, item.id],
          }))}
        />
      </Group>
      {linking && (
        <Modal title="Link wallet" onClose={() => setLinking(false)}>
          <label className="prefs-field">
            Ecosystem
            <select value={network} onChange={(e) => setNetwork(e.target.value)}>
              <option>Ethereum</option>
              <option>Solana</option>
            </select>
          </label>
          <Button
            disabled={wallets.includes(network)}
            onClick={() => {
              actions.preference('demoWallets', [...wallets, network])
              setLinking(false)
            }}
          >
            {wallets.includes(network) ? 'Already linked' : 'Link demo wallet'}
          </Button>
        </Modal>
      )}
    </>
  )
}
