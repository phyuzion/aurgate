import { Modal, Table } from '../../ui'
import { number, usd } from '../../data'

export function RankingDialogs({ dialog, trader, close, entries, points, factor }) {
  if (dialog === 'points')
    return (
      <Modal title="How Points Work" onClose={close}>
        <dl className="keyvalues">
          <div>
            <dt>Trading activity</dt>
            <dd>Participate in eligible challenges</dd>
          </div>
          <div>
            <dt>Community</dt>
            <dd>Refer traders</dd>
          </div>
          <div>
            <dt>Distribution</dt>
            <dd>Weekly</dd>
          </div>
        </dl>
        <p>Free Trial activity does not earn points.</p>
      </Modal>
    )
  if (dialog === 'payouts')
    return (
      <Modal title="Payouts" onClose={close}>
        <Table
          columns={['Trader', 'Amount', 'Last paid']}
          rows={entries.map((e) => ({
            key: e.name,
            cells: [e.name, usd(e.largest * factor), e.daysAgo + 'd ago'],
          }))}
        />
      </Modal>
    )
  if (!trader) return null
  return (
    <Modal title={trader.name} onClose={close}>
      <p>{trader.spent == null ? 'Private profile' : 'Trader profile'}</p>
      <dl className="keyvalues">
        {points && (
          <div>
            <dt>Points</dt>
            <dd>{number(trader.points)}</dd>
          </div>
        )}
        <div>
          <dt>Paid out</dt>
          <dd>{usd(trader.paid * factor)}</dd>
        </div>
        <div><dt>Spent</dt><dd>{trader.spent == null ? 'Private' : usd(trader.spent * factor)}</dd></div>
        <div><dt>Net</dt><dd>{trader.net == null ? 'Private' : usd(trader.net * factor)}</dd></div>
        <div><dt>Last paid</dt><dd>{trader.daysAgo} {trader.daysAgo === 1 ? 'day' : 'days'} ago</dd></div>
        <div>
          <dt>Payouts</dt>
          <dd>{trader.payouts}</dd>
        </div>
        <div>
          <dt>Largest payout</dt>
          <dd>{usd(trader.largest * factor)}</dd>
        </div>
      </dl>
    </Modal>
  )
}
