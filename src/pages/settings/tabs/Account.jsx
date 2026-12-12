import { useRef, useState } from 'react'
import { Camera, UserRound } from 'lucide-react'
import { Button, Modal } from '../../../ui'
import { Switch } from '../../../components/Switch'
import { Group } from '../Controls'

export function Account({ state, actions }) {
  const [name, setName] = useState(state.profile.name)
  const [confirm, setConfirm] = useState(false)
  const [error, setError] = useState('')
  const upload = useRef(null)
  const saveName = () => {
    if (name.trim() && name.trim() !== state.profile.name)
      actions.setProfile({ ...state.profile, name: name.trim() })
    else setName(state.profile.name)
  }
  async function selectPhoto(event) {
    const file = event.target.files[0]
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 512000) {
      setError('Choose a PNG, JPG or WebP under 500 KB.')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      actions.preference('profilePhoto', reader.result)
      setError('')
    }
    reader.readAsDataURL(file)
  }
  return (
    <>
      <div className="prefs-profile">
        <button
          className="prefs-avatar"
          onClick={() => upload.current.click()}
          aria-label="Upload profile photo"
        >
          {state.preferences.profilePhoto ? (
            <img src={state.preferences.profilePhoto} alt="Profile" />
          ) : (
            <UserRound size={26} />
          )}
          <Camera className="prefs-camera" size={12} />
        </button>
        <input
          hidden
          type="file"
          ref={upload}
          accept="image/png,image/jpeg,image/webp"
          onChange={selectPhoto}
        />
        <div>
          <strong>{state.profile.name}</strong>
          <p>Demo account</p>
        </div>
      </div>
      {error && <p role="alert">{error}</p>}
      <Group title="General">
        <div className="prefs-fields">
          <label className="prefs-field">
            Username
            <input
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={saveName}
              onKeyDown={(e) => {
                if (e.key === 'Enter') e.currentTarget.blur()
              }}
            />
          </label>
          <label className="prefs-field">
            Email address
            <input disabled value="trader@example.com" />
          </label>
        </div>
      </Group>
      <Switch
        label="Public profile"
        description="Allow visitors to view your challenges, balance, positions, orders and trades."
        checked={!!state.profile.public}
        onChange={(value) => actions.setProfile({ ...state.profile, public: value })}
      />
      <Group title="Referral Information">
        <p>Not referred</p>
      </Group>
      <Group
        title="Delete account"
        description="Delete this browser’s local demo account and trading history."
        action={
          <Button className="prefs-danger" onClick={() => setConfirm(true)}>
            Delete
          </Button>
        }
      />
      {confirm && (
        <Modal title="Delete demo account?" onClose={() => setConfirm(false)}>
          <p>This removes the demo data stored in this browser.</p>
          <div className="actions">
            <Button onClick={() => setConfirm(false)}>Cancel</Button>
            <Button className="prefs-danger" onClick={actions.deleteDemoAccount}>
              Delete demo account
            </Button>
          </div>
        </Modal>
      )}
    </>
  )
}
