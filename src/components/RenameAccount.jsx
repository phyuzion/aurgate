import { useState } from 'react'
import { Modal } from '../ui'

export function RenameAccount({ account, save, close }) {
  const [name, setName] = useState(account.name)
  return (
    <Modal title="Rename account" onClose={close}>
      <form
        className="settings-form"
        onSubmit={(event) => {
          event.preventDefault()
          if (!name.trim()) return
          save({ name: name.trim() })
          close()
        }}
      >
        <label>
          Account name
          <input
            autoFocus
            required
            maxLength={48}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <button type="submit" className="button button-primary" disabled={!name.trim()}>
          Save
        </button>
      </form>
    </Modal>
  )
}
