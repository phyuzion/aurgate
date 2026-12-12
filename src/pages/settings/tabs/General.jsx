import { useState } from 'react'
import { Button, Modal } from '../../../ui'
import { Group, PreferenceSwitch } from '../Controls'

const languages = [
  'English',
  'French',
  'Español',
  '中文',
  'Deutsch',
  'Português',
  '日本語',
  'Italiano',
  'Українська',
  'Türkçe',
]

export function General({ state, actions }) {
  const [cookies, setCookies] = useState(false)
  return (
    <>
      <Group title="General">
        <label className="prefs-row">
          <span className="prefs-grow">Language</span>
          <select
            value={state.preferences.language || 'English'}
            onChange={(e) => actions.preference('language', e.target.value)}
          >
            {languages.map((language) => (
              <option key={language}>{language}</option>
            ))}
          </select>
        </label>
        <div className="prefs-row">
          <span className="prefs-grow">Theme</span>
          <div className="prefs-themes">
            {['Light', 'Dark', 'System'].map((theme) => (
              <Button key={theme} disabled={theme !== 'Dark'} aria-pressed={theme === 'Dark'}>
                {theme}
              </Button>
            ))}
          </div>
        </div>
      </Group>
      <Group
        title="Cookies"
        description="Choose which cookies and similar storage this device may use."
        action={<Button onClick={() => setCookies(true)}>Cookie settings</Button>}
      />
      {cookies && (
        <Modal title="Cookie settings" onClose={() => setCookies(false)}>
          <div className="prefs-row">
            <strong className="prefs-grow">Essential storage</strong>
            <small>Always on</small>
          </div>
          <PreferenceSwitch state={state} actions={actions} name="analyticsCookies" label="Analytics" />
          <PreferenceSwitch state={state} actions={actions} name="marketingCookies" label="Marketing" />
          <Button onClick={() => setCookies(false)}>Done</Button>
        </Modal>
      )}
    </>
  )
}
