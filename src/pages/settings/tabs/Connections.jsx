import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Button, Modal } from '../../../ui'
import { Group } from '../Controls'

export function Connections({ state, actions }) {
  const [dialog, setDialog] = useState(false)
  const linked = !!state.preferences.discordLinked
  return (
    <Group title="Connected Accounts" description="Link external accounts to your profile.">
      <div className="prefs-row">
        <MessageCircle size={20} />
        <div className="prefs-grow">
          <strong>Discord</strong>
          <p>{linked ? 'Demo connection' : 'Not connected'}</p>
        </div>
        <Button onClick={() => setDialog(true)}>{linked ? 'Unlink Discord' : 'Link Discord'}</Button>
      </div>
      {dialog && (
        <Modal title={linked ? 'Unlink Discord' : 'Link Discord'} onClose={() => setDialog(false)}>
          <p>This connection uses a local demo profile.</p>
          <Button
            onClick={() => {
              actions.preference('discordLinked', !linked)
              setDialog(false)
            }}
          >
            {linked ? 'Unlink' : 'Connect demo profile'}
          </Button>
        </Modal>
      )}
    </Group>
  )
}
