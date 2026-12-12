import { useState } from 'react'
import { leaderboard, usd } from '../../data'
import { Modal, Table } from '../../ui'

export function EventStandings({ event }) {
  const [trader, setTrader] = useState(null)
  return (
    <section className="ev-box">
      <header>
        <h2>Leaderboard</h2>
        <small>Rankings are determined by realized P&amp;L, from highest to lowest.</small>
      </header>
      <Table
        columns={['Rank', 'Trader', 'Equity', 'Realized P&L', 'ROI']}
        rows={
          event.status === 'Upcoming'
            ? []
            : leaderboard.map((person, i) => ({
                key: person.name,
                cells: [
                  <b>#{i + 1}</b>,
                  <button className="plain" onClick={() => setTrader(person)}>
                    {person.name}
                  </button>,
                  usd(event.allocation + person.pnl),
                  <b className="positive">+{usd(person.pnl)}</b>,
                  <b className="positive">+{((100 * person.pnl) / event.allocation).toFixed(2)}%</b>,
                ],
              }))
        }
        empty="Rankings will appear once the competition starts."
      />
      {trader && (
        <Modal title={trader.name} onClose={() => setTrader(null)}>
          <p>Competition performance</p>
          <dl className="keyvalues">
            <div>
              <dt>Equity</dt>
              <dd>{usd(event.allocation + trader.pnl)}</dd>
            </div>
            <div>
              <dt>Realized P&amp;L</dt>
              <dd>+{usd(trader.pnl)}</dd>
            </div>
          </dl>
        </Modal>
      )}
    </section>
  )
}
