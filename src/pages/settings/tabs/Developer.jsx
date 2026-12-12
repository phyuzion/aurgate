import { hrefFor } from '../../../paths'
import { useState } from 'react'
import { Button, Modal, Table } from '../../../ui'
import { Group } from '../Controls'

const reference = {
  Health: [
    ['GET', '/health', 'API health check'],
    ['GET', '/health/services', 'Core service status'],
  ],
  User: [['GET', '/users/me', 'Current user profile']],
  Challenges: [
    ['GET', '/challenges', 'List available challenges'],
    ['GET', '/challenge-attempts', 'List challenge attempts'],
    ['GET', '/challenge-attempts/{attemptId}', 'Attempt details'],
  ],
  Orders: [
    ['GET', '/accounts/{accountId}/orders', 'List orders'],
    ['POST', '/accounts/{accountId}/orders', 'Place an order'],
    ['POST', '/accounts/{accountId}/orders/{orderId}/cancel', 'Cancel an order'],
  ],
  Positions: [['GET', '/accounts/{accountId}/positions', 'Open positions']],
  Trades: [['GET', '/accounts/{accountId}/trades', 'Trade history']],
}
export function Developer({ state, actions }) {
  const [editing, setEditing] = useState(false)
  const [label, setLabel] = useState('')
  const [access, setAccess] = useState('Read only')
  const keys = state.preferences.demoKeys || []
  const code = state.preferences.builderCode
  const create = () => {
    const item = {
      label: label.trim(),
      id: 'demo_' + crypto.randomUUID().slice(0, 8),
      access,
      date: new Date().toLocaleDateString(),
    }
    actions.preference('demoKeys', [...keys, item])
    setLabel('')
    setEditing(false)
  }
  return (
    <>
      <Group
        title="API Keys"
        description="Manage local keys for simulated API access."
        action={<Button onClick={() => setEditing(true)}>Create API Key</Button>}
      >
        <Table
          columns={['Key', 'Created', 'Last Used', 'Access', '']}
          empty="No API keys yet"
          rows={keys.map((key) => ({
            key: key.id,
            cells: [
              key.label + ' · ' + key.id,
              key.date,
              'Never',
              key.access,
              <Button
                onClick={() =>
                  actions.preference(
                    'demoKeys',
                    keys.filter((item) => item.id !== key.id),
                  )
                }
              >
                Revoke
              </Button>,
            ],
          }))}
        />
      </Group>
      <Group
        title="Builder Code"
        description="Your unique code for API usage attribution and tracking."
        action={
          <Button
            disabled={!!code}
            onClick={() =>
              actions.preference('builderCode', {
                id: 'demo_' + crypto.randomUUID().slice(0, 8),
                date: new Date().toLocaleDateString(),
              })
            }
          >
            Create Code
          </Button>
        }
      >
        <Table
          columns={['Key', 'Status', 'Created']}
          empty="No builder code yet"
          rows={code ? [{ key: code.id, cells: [code.id, 'Active', code.date] }] : []}
        />
      </Group>
      <Group
        title="API Reference"
        action={
          <a href={hrefFor("/site/developers")}>
            Full docs ↗
          </a>
        }
      >
        <p>Example base URL · https://api.aurgate.example/v1</p>
        <p>WebSocket: wss://api.aurgate.example/ws</p>
        {Object.entries(reference).map(([section, endpoints]) => (
          <div key={section} className="prefs-endpoints">
            <h4>{section}</h4>
            {endpoints.map(([method, path, description]) => (
              <div key={method + path}>
                <code>
                  {method} {path}
                </code>
                <small>{description}</small>
              </div>
            ))}
          </div>
        ))}
      </Group>
      {editing && (
        <Modal title="Create API Key" onClose={() => setEditing(false)}>
          <form
            className="prefs-form"
            onSubmit={(e) => {
              e.preventDefault()
              create()
            }}
          >
            <label className="prefs-field">
              Name
              <input required maxLength={40} value={label} onChange={(e) => setLabel(e.target.value)} />
            </label>
            <label className="prefs-field">
              Access
              <select value={access} onChange={(e) => setAccess(e.target.value)}>
                <option>Read only</option>
                <option>Read and trade</option>
              </select>
            </label>
            <button className="button button-primary" disabled={!label.trim()}>
              Create demo key
            </button>
          </form>
        </Modal>
      )}
    </>
  )
}
