import { useRef } from 'react'
import { ChevronDown, RotateCcw } from 'lucide-react'
import { Button } from '../../ui'
import { tradeTabs } from '../trade/tradeTabs'

const bookTabs = ['Order Book', 'Trades', 'Depth Chart', 'Info']
const directions = [
  ['bookFullHeight', 'Full height'],
  ['bookLeftSide', 'Left side'],
  ['bookSplit', 'Split'],
]

function Visibility({ items, hidden, onChange, fixed = [], keepOne = false }) {
  return items.map((item) => {
    const visible = !hidden.includes(item)
    const locked = fixed.includes(item)
    const last = keepOne && visible && items.filter((name) => !hidden.includes(name)).length === 1
    return (
      <label key={item} className="prefs-layout-option">
        <input
          type="checkbox"
          checked={visible}
          disabled={locked || last}
          onChange={() => onChange(visible ? [...hidden, item] : hidden.filter((name) => name !== item))}
        />
        <span>{item}</span>
        {locked && <small>Always shown</small>}
      </label>
    )
  })
}
export function TradingLayout({ state, actions }) {
  const disclosure = useRef(null)
  const set = actions.preference
  const prefs = state.preferences
  function reset() {
    set('hiddenBookTabs', [])
    set('hiddenActivityTabs', [])
    for (const [key] of directions) set(key, false)
  }
  return (
    <details
      className="prefs-layout"
      ref={disclosure}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          disclosure.current.open = false
        }
      }}
    >
      <summary>
        Layout <ChevronDown size={14} />
      </summary>
      <div className="prefs-layout-content">
        <h4>Market data</h4>
        <Visibility
          items={bookTabs}
          hidden={prefs.hiddenBookTabs || []}
          onChange={(value) => set('hiddenBookTabs', value)}
          keepOne
        />
        <div className="prefs-layout-directions">
          {directions.map(([key, label]) => (
            <label className="prefs-layout-option" key={key}>
              <input type="checkbox" checked={!!prefs[key]} onChange={(e) => set(key, e.target.checked)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <h4>Activity</h4>
        <Visibility
          items={tradeTabs}
          hidden={prefs.hiddenActivityTabs || []}
          fixed={tradeTabs.slice(0, 2)}
          onChange={(value) => set('hiddenActivityTabs', value)}
        />
        <h4>Panels</h4>
        <Visibility
          items={['Account panel', 'Chart', 'Order Entry']}
          hidden={[]}
          fixed={['Account panel', 'Chart', 'Order Entry']}
        />
        <Button onClick={reset}>
          <RotateCcw size={13} /> Reset layout
        </Button>
      </div>
    </details>
  )
}
