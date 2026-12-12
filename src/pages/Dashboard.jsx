import { useState } from 'react'
import { ListFilter, Plus, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BalanceOverview } from './dashboard/BalanceOverview'
import { ChallengeCard } from './dashboard/ChallengeCard'
import { BottomSheet } from '../components/BottomSheet'
import { Popover } from '../shell/Popover'
import './dashboard/dashboard.css'

export function Dashboard({
  accounts,
  verified,
  orders = [],
  selectedAccount,
  selectAccount,
  actions,
  preferences = {},
}) {
  const [viewAll, setViewAll] = useState(false)
  const [menu, setMenu] = useState(null)
  const selected = accounts.find((account) => account.id === selectedAccount)
  const select = selectAccount || actions?.selectAccount || (() => {})
  const hideTrials = preferences.hideTrials || false
  const visible = accounts.filter(
    (account) => !hideTrials || !(account.stage === 'Trial' || account.split === 0),
  )
  const close = () => setMenu(null)
  const cards = (
    <div className={viewAll ? 'dash-sheet-grid' : 'account-tiles'}>
      {visible.map((account) => (
        <ChallengeCard
          key={account.id}
          account={account}
          open={menu === account.id}
          toggle={() => setMenu(menu === account.id ? null : account.id)}
          close={close}
          select={select}
          update={(values) => actions.updateAccount(account.id, values)}
        />
      ))}
      <Link to="/challenges" className="buy-tile" onClick={() => setViewAll(false)}>
        <Plus size={20} />
        Buy Challenge
      </Link>
    </div>
  )
  return (
    <div className="home-screen">
      <BalanceOverview
        accounts={accounts}
        orders={orders}
        selected={selected}
        verified={verified}
        selectAccount={select}
        menu={menu}
        setMenu={setMenu}
      />
      <section className="home-accounts">
        <header className="dash-list-header">
          <span>Challenges ({visible.length})</span>
          {accounts.length > 0 && (
            <div className="dash-filter-wrap">
              <button
                aria-label="Filters"
                className="dash-filter"
                type="button"
                data-popover-trigger
                aria-haspopup="dialog"
                aria-expanded={menu === 'filters'}
                onClick={() => setMenu(menu === 'filters' ? null : 'filters')}
              >
                <ListFilter size={14} />
                <span>Filters</span>
              </button>
              <button
                type="button"
                className="dash-view-all"
                aria-label="View all challenges"
                onClick={() => {
                  close()
                  setViewAll(true)
                }}
              >
                <ChevronRight size={16} />
              </button>
              {menu === 'filters' && (
                <Popover label="Challenge filters" dismiss={close} className="dash-filter-menu">
                  <label>
                    <input
                      type="checkbox"
                      checked={hideTrials}
                      onChange={(event) => actions.preference('hideTrials', event.target.checked)}
                    />{' '}
                    Hide free trial
                  </label>
                </Popover>
              )}
            </div>
          )}
        </header>
        {viewAll ? (
          <BottomSheet
            title="Challenges"
            onClose={() => {
              close()
              setViewAll(false)
            }}
          >
            {cards}
          </BottomSheet>
        ) : (
          cards
        )}
      </section>
    </div>
  )
}
