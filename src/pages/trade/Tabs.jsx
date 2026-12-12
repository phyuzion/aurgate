import { useState } from 'react'
import { Settings, X } from 'lucide-react'

export function Tabs({ label, items, active, onChange, hidden, setHidden, fixed = [], children }) {
  const [settings, setSettings] = useState(false)
  const visible = items.filter((item) => !hidden.includes(item))
  function toggle(item) {
    if (hidden.includes(item)) {
      setHidden(hidden.filter((name) => name !== item))
    } else if (visible.length > 1) {
      setHidden([...hidden, item])
      if (item === active) onChange(visible.find((name) => name !== item))
    }
  }
  return (
    <header className="tt-tabbar">
      <select className="tt-tab-select" aria-label={label + ' view'} value={active} onChange={(e) => onChange(e.target.value)}>
        {visible.map((item) => <option key={item}>{item}</option>)}
      </select>
      <div role="tablist" aria-label={label} className="tt-tabs">
        {visible.map((item) => (
          <span key={item}>
            <button role="tab" aria-selected={item === active} onClick={() => onChange(item)}>
              {item}
            </button>
            {!fixed.includes(item) && visible.length > 1 && (
              <button className="tt-close-tab" aria-label={'Close ' + item} onClick={() => toggle(item)}>
                <X size={10} />
              </button>
            )}
          </span>
        ))}
      </div>
      {children}
      <button
        className="tt-tool"
        aria-label={label + ' settings'}
        title="Panel settings"
        aria-expanded={settings}
        onClick={() => setSettings(!settings)}
      >
        <Settings size={13} />
      </button>
      {settings && (
        <div className="tt-popover">
          <strong>Panel settings</strong>
          {items.map((item) => (
            <label key={item}>
              <input
                type="checkbox"
                checked={!hidden.includes(item)}
                disabled={fixed.includes(item) || (visible.length === 1 && visible.includes(item))}
                onChange={() => toggle(item)}
              />{' '}
              {item}
            </label>
          ))}
          <button onClick={() => setSettings(false)}>Done</button>
        </div>
      )}
    </header>
  )
}
