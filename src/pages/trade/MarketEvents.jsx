import { useState } from 'react'
import { Table } from '../../ui'

export function NewsFeed() {
  const [opened, setOpened] = useState(null)
  const items = [
    ['Digital asset markets', 'Bitcoin and Ethereum lead the crypto market watchlist.', '12:10 UTC'],
    ['Index session', 'US index markets prepare for the next trading session.', '11:30 UTC'],
    ['Commodity markets', 'Gold is available in the commodities watchlist.', '10:45 UTC'],
  ]
  return (
    <div className="tt-news">
      {items.map(([title, body, time]) => (
        <details
          key={title}
          open={opened === title}
          onToggle={(e) => {
            if (e.currentTarget.open) setOpened(title)
          }}
        >
          <summary>
            {title}
            <small>{time}</small>
          </summary>
          <p>{body}</p>
        </details>
      ))}
    </div>
  )
}

export function Calendar() {
  const [range, setRange] = useState('This week')
  const rows =
    range === 'Next week'
      ? [
          ['Tue 13:30', 'US', 'Retail Sales', 'High'],
          ['Thu 13:30', 'US', 'Initial Jobless Claims', 'Medium'],
        ]
      : [
          ['Wed 13:30', 'US', 'Consumer Price Index', 'High'],
          ['Fri 15:00', 'US', 'Consumer Sentiment', 'Medium'],
        ]
  return (
    <>
      <div className="tt-subtools">
        <select aria-label="Calendar range" value={range} onChange={(e) => setRange(e.target.value)}>
          <option>This week</option>
          <option>Next week</option>
        </select>
        <small>Sample calendar · UTC</small>
      </div>
      <Table
        columns={['Time', 'Country', 'Event', 'Impact']}
        rows={rows.map((r) => ({ key: r[2], cells: r }))}
      />
    </>
  )
}
