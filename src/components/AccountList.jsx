import { ArrowRight, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { accountSize, usd } from '../data'
import { Change, Status, Table, Token } from '../ui'

export function AccountList({ accounts }) {
  return <Table columns={['Account', 'Stage', 'Equity', 'Return', '']} empty="No accounts in this view." rows={accounts.map(account => ({
    key: account.id,
    cells: [
      <Link className="identity" to={'/accounts/' + account.id}><Token color={account.stage === 'Funded' ? 'mint' : 'blue'}><Wallet size={16} /></Token><span><strong>{account.name}</strong><small>{account.id} · {accountSize(account.size)}</small></span></Link>,
      <Status>{account.stage}</Status>,
      usd(account.equity),
      <Change value={(account.equity / account.size - 1) * 100} />,
      <Link aria-label={'Open ' + account.name} className="table-arrow" to={'/accounts/' + account.id}><ArrowRight size={16} /></Link>,
    ],
  }))} />
}
