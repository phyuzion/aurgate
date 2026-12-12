import { useState } from 'react'
import { Button, Modal } from '../../ui'
import { Switch } from '../../components/Switch'

export function Group({ title, description, action, children }) {
  return (
    <section className="prefs-group">
      <div className="prefs-group-head">
        <div>
          <h3>{title}</h3>
          {description && <p>{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function PreferenceSwitch({ name, label, description, initial = false, state, actions }) {
  return (
    <Switch
      label={label}
      description={description}
      checked={state.preferences[name] ?? initial}
      onChange={(value) => actions.preference(name, value)}
    />
  )
}

export function Verify({ state, actions, short = false }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <Button disabled={state.verified} onClick={() => setOpen(true)}>
        {state.verified ? 'Verified' : short ? 'Verify now' : 'Verify'}
      </Button>
      {open && (
        <Modal title="Identity verification" onClose={() => setOpen(false)}>
          <p>Complete the local checklist to unlock simulated payouts.</p>
          <Button
            tone="primary"
            onClick={() => {
              actions.verify()
              setOpen(false)
            }}
          >
            Mark demo identity verified
          </Button>
        </Modal>
      )}
    </>
  )
}
