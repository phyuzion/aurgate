import { Book } from './OrderBook'
import { MarketInfo } from './MarketInfo'
import { useState } from 'react'
import { ArrowLeftRight, ChevronsUpDown, Columns2, Rows3 } from 'lucide-react'
import { Depth } from '../../components/Charts'
import { bookLevels, pairFor, quote, tickFor } from './marketData'
import { Tabs } from './Tabs'

const sections = ['Order Book', 'Trades', 'Depth Chart', 'Info']
function Tape({ market }) {
  return (
    <div className="tt-tape">
      <div className="tt-book-head">
        <span>Price</span>
        <span>Size ({market.symbol})</span>
        <span>Time</span>
      </div>
      {bookLevels(market, tickFor(market), 'bids').map((row, i) => (
        <div className="tt-print" key={i}>
          <span className={i % 3 ? 'tt-up' : 'tt-down'}>{quote(row.price)}</span>
          <span>{quote(row.amount, 4)}</span>
          <span>12:04:{String(59 - i * 4).padStart(2, '0')}</span>
        </div>
      ))}
    </div>
  )
}

export function MarketBook({ market, onPrice, move, extend, expanded, mobileTab, preferences, preference }) {
  const [desktopTab, setTab] = useState(sections[0])
  const hidden = preferences.hiddenBookTabs || []
  const setHidden = (value) => preference?.('hiddenBookTabs', value)
  const split = Boolean(preferences.bookSplit)
  const setSplit = (value) => preference?.('bookSplit', value)
  const tab =
    mobileTab || (hidden.includes(desktopTab) ? sections.find((t) => !hidden.includes(t)) : desktopTab)
  return (
    <section aria-label="Market data" className="tt-card tt-book">
      <Tabs
        label="Market data"
        items={sections}
        active={tab}
        onChange={setTab}
        hidden={hidden}
        setHidden={setHidden}
      >
        <button
          className="tt-tool"
          title="Move panel"
          aria-label="Move panel to opposite side"
          onClick={move}
        >
          <ArrowLeftRight size={12} />
        </button>
        <button className="tt-tool" title="Extend to full height" aria-pressed={expanded} onClick={extend}>
          <ChevronsUpDown size={12} />
        </button>
        <button className="tt-tool" title="Split panel" aria-pressed={split} onClick={() => setSplit(!split)}>
          {split ? <Rows3 size={12} /> : <Columns2 size={12} />}
        </button>
      </Tabs>
      <div className="tt-book-content">
        {tab === 'Order Book' && <Book market={market} onPrice={onPrice} />}
        {tab === 'Trades' && <Tape market={market} />}
        {tab === 'Depth Chart' && <Depth market={market} />}
        {tab === 'Info' && <MarketInfo market={market} />}
      </div>
      {split && (
        <div className="tt-split">
          <strong>{tab === 'Trades' ? 'Order Book' : 'Trades'}</strong>
          {tab === 'Trades' ? <Book market={market} onPrice={onPrice} /> : <Tape market={market} />}
        </div>
      )}
    </section>
  )
}
