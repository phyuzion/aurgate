import { Group, PreferenceSwitch } from '../Controls'
import { TradingLayout } from '../TradingLayout'
const flags = {
  Orders: [
    ['skipCancelOrderConfirm', 'Skip cancel order confirmation'],
    ['skipReverseConfirm', 'Skip reverse confirmation'],
    ['orderFillSound', 'Play sound on order fill', true],
    ['persistSizeAfterOrder', 'Persist size after order'],
    ['persistPctAfterOrder', 'Persist % of available margin'],
  ],
  Display: [
    ['hidePnl', 'Hide PNL values'],
    ['showTradeMarkers', 'Show buy/sell markers on chart', true],
  ],
  Drawdown: [
    ['showMaxDd', 'Show Max Drawdown', true],
    ['showDailyDd', 'Show Daily Drawdown', true],
    ['showPass', 'Show Profit Target', true],
  ],
  Features: [
    ['showPairTrade', 'Show pair trade · Beta'],
    ['copyTradingEnabled', 'Multi-account · Beta'],
  ],
}
const shortcuts = [
  ['Open market selector', '⌘ /'],
  ['Buy / Long', '⌘ B'],
  ['Sell / Short', '⌘ S'],
  ['Open leverage dialog', '⌘ L'],
  ['Chart timeframe', '⌘ 1–5'],
  ['Toggle PNL visibility', '⌘ H'],
]
export function Trading({ state, actions }) {
  function select(key, label, values) {
    return (
      <label className="prefs-row">
        <span className="prefs-grow">{label}</span>
        <select
          value={state.preferences[key] || values[0]}
          onChange={(e) => actions.preference(key, e.target.value)}
        >
          {values.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </label>
    )
  }
  return (
    <>
      {Object.entries(flags).map(([group, items]) => (
        <Group key={group} title={group}>
          {group === 'Display' && select('tradingMode', 'Trading mode', ['Perps', 'Futures Beta'])}
          {items.map(([name, label, initial]) => (
            <PreferenceSwitch key={name} {...{ state, actions, name, label, initial }} />
          ))}
          {group === 'Display' && <TradingLayout state={state} actions={actions} />}
        </Group>
      ))}
      <Group title="Keyboard Shortcuts">
        {shortcuts.map(([label, shortcut]) => (
          <div key={label} className="prefs-shortcut">
            {label}
            <kbd>{shortcut}</kbd>
          </div>
        ))}
      </Group>
      <Group title="Demo order defaults">
        {select('orderType', 'Default order type', ['Market', 'Limit'])}
        <PreferenceSwitch state={state} actions={actions} name="confirm" label="Confirm simulated orders" />
      </Group>
    </>
  )
}
