import { number, usd } from '../../data'

const payoutColumns = [
  ['Paid Out', 'paid'],
  ['Spent', 'spent'],
  ['Net', 'net'],
  ['Payouts'],
  ['Largest'],
  ['Last Paid'],
]
export function RankingTable({ points, entries, start, sort, ascending, sortBy, onTrader, factor }) {
  const money = (value) => (value == null ? '—' : usd(value * factor))
  return (
    <div className="lb-table">
      <table className={points ? 'lb-points-table' : 'lb-payouts-table'}>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Trader</th>
            {points ? (
              <th scope="col">Points</th>
            ) : (
              payoutColumns.map(([title, key]) => (
                <th scope="col" key={title}>
                  {key ? (
                    <button onClick={() => sortBy(key)}>
                      {title} {sort === key && (ascending ? '↑' : '↓')}
                    </button>
                  ) : (
                    title
                  )}
                </th>
              ))
            )}
          </tr>
        </thead>
        <tbody>
          {entries.map((trader, index) => (
            <tr key={trader.name}>
              <td>
                <div className={'lb-rank rank-' + (start + index + 1)}>
                  <span>{start + index + 1}</span>
                  <i style={{ background: points ? '#222225' : trader.color }}>
                    {points ? trader.name[0] : '✧'}
                  </i>
                </div>
              </td>
              <td>
                <button onClick={() => onTrader(trader)}>{trader.name}</button>
                {!points && (
                  <small className="lb-mobile-count">
                    {trader.payouts} {trader.payouts === 1 ? 'payout' : 'payouts'}
                  </small>
                )}
                {!points && trader.spent == null && <b className="lb-private">Private</b>}
              </td>
              {points ? (
                <td>{number(trader.points)}</td>
              ) : (
                <>
                  <td className="lb-mobile-value">
                    {trader[sort] == null ? '—' : (trader[sort] > 0 ? '+' : '') + money(trader[sort])}
                  </td>
                  <td className="lb-positive">{money(trader.paid)}</td>
                  <td>{money(trader.spent)}</td>
                  <td>{money(trader.net)}</td>
                  <td>{trader.payouts}</td>
                  <td>{money(trader.largest)}</td>
                  <td>
                    {trader.daysAgo} {trader.daysAgo === 1 ? 'day' : 'days'} ago
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
