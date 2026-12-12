import { Check, ChevronDown, Layers, Wallet } from 'lucide-react'
import { Popover } from '../../shell/Popover'
import { usd } from '../../data'

export function AccountPicker({ accounts, selected, select, open, toggle, close }) {
  return (
    <div className="dash-picker">
      <button
        type="button"
        className="dash-selector"
        aria-expanded={open}
        aria-haspopup="dialog"
        data-popover-trigger
        onClick={toggle}
      >
        <Layers size={14} />
        {selected?.name || 'All accounts'} <ChevronDown size={13} />
      </button>
      {open && (
        <Popover label="Select account" dismiss={close} className="dash-picker-menu">
          <div className="menu-list">
            <button
              onClick={() => {
                select('')
                close()
              }}
            >
              <span>
                <Layers size={15} />
                All accounts
              </span>
              {!selected && <Check size={14} />}
            </button>
            {accounts.map((account) => (
              <button
                key={account.id}
                onClick={() => {
                  select(account.id)
                  close()
                }}
              >
                <span>
                  <Wallet size={15} />
                  <span>
                    {account.name}
                    <small>{usd(account.equity)}</small>
                  </span>
                </span>
                {selected?.id === account.id && <Check size={14} />}
              </button>
            ))}
          </div>
        </Popover>
      )}
    </div>
  )
}
