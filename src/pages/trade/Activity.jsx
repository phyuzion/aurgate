import { Table } from '../../ui'
import { Tabs } from './Tabs'
import { ActivityTable } from './ActivityTable'
import { NewsFeed, Calendar } from './MarketEvents'
import { tradeTabs } from './tradeTabs'

export function Activity({
  activity,
  setActivity,
  orders,
  account,
  accounts,
  trade,
  preferences,
  preference,
  allAccounts,
  setAllAccounts,
}) {
  const hidden = preferences.hiddenActivityTabs || []
  const setHidden = (value) => preference?.('hiddenActivityTabs', value)
  const selected = hidden.includes(activity) ? 'Positions' : activity
  return (
    <section aria-label="Trading activity" className="tt-card tt-activity">
      <Tabs
        label="Trading activity"
        fixed={tradeTabs.slice(0, 2)}
        active={selected}
        items={tradeTabs}
        onChange={setActivity}
        hidden={hidden}
        setHidden={setHidden}
      >
        <label className="tt-all-accounts">
          <input
            type="checkbox"
            role="switch"
            checked={allAccounts}
            onChange={(e) => setAllAccounts(e.target.checked)}
          />
          All accounts
        </label>
      </Tabs>
      {tradeTabs.slice(0, 4).includes(selected) && (
        <ActivityTable
          key={selected}
          accounts={accounts}
          activity={selected}
          orders={orders}
          account={account}
          trade={trade}
          preferences={preferences}
        />
      )}
      {selected === 'News' && <NewsFeed />}
      {selected === 'Economic Calendar' && <Calendar />}
      {selected === 'Trading Hours' && (
        <Table
          columns={['Market', 'Trading session', 'Time zone']}
          rows={[
            ['Crypto', '24 hours · 7 days', 'UTC'],
            ['FX', 'Sunday – Friday', 'New York'],
            ['US indices', 'Monday – Friday', 'New York'],
            ['Commodities', 'Sunday – Friday', 'Chicago'],
          ].map((r) => ({ key: r[0], cells: r }))}
        />
      )}
    </section>
  )
}
