import { useEffect, useRef, useState } from 'react'
import { Search, Star } from 'lucide-react'
import { usd } from '../../data'
import { TableFrame } from '../../components/TableFrame'
import { Modal } from '../../ui'
import { pairFor, terminalMarkets } from './marketData'

const sectors = [
  'Favorites',
  'All',
  'Crypto',
  'Equity',
  'Commodities',
  'Indices',
  'FX',
  'Rates',
  'Pre-IPO',
  'New',
]
const columns = [
  ['Symbol', 'symbol'],
  ['Last Price', 'price'],
  ['24H Change', 'change'],
  ['Volume', 'volumeUsd'],
  ['Cap', 'cap'],
  ['OI', 'openInterest'],
]
export function MarketSelector({ selectMarket, close, preferences, preference }) {
  const [query, setQuery] = useState('')
  const [sector, setSector] = useState('All')
  const [sort, setSort] = useState('volumeUsd')
  const [desc, setDesc] = useState(true)
  const search = useRef(null)
  useEffect(() => {
    search.current?.focus()
  }, [])
  const favorites = preferences.favoriteMarkets || []
  function favorite(symbol) {
    preference?.(
      'favoriteMarkets',
      favorites.includes(symbol) ? favorites.filter((s) => s !== symbol) : [...favorites, symbol]
    )
  }
  function sortBy(field) {
    setDesc(field === sort ? !desc : field !== 'symbol')
    setSort(field)
  }
  function inSector(m) {
    if (sector === 'All') return true
    if (sector === 'Favorites') return favorites.includes(m.symbol)
    if (sector === 'New') return m.isNew
    return m.sector === sector
  }
  const matches = terminalMarkets
    .filter(
      (m) => inSector(m) && (m.name + ' ' + pairFor(m)).toLowerCase().includes(query.trim().toLowerCase())
    )
    .sort((a, b) => {
      const difference = sort === 'symbol' ? a.symbol.localeCompare(b.symbol) : a[sort] - b[sort]
      return desc ? -difference : difference
    })
  return (
    <Modal title="Select market" onClose={close}>
      <div className="tt-market-dialog">
        <label className="tt-search">
          <Search size={16} />
          <input
            ref={search}
            value={query}
            placeholder="Search markets"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="tt-pills">
          {sectors.map((name) => (
            <button key={name} aria-pressed={sector === name} onClick={() => setSector(name)}>
              {name}
            </button>
          ))}
        </div>
        <TableFrame className="market-results" minimumWidth={580}>
          <div className="record-sort">
            <label>Sort by <select value={sort} onChange={(e) => sortBy(e.target.value)}>
              {columns.map(([label, field]) => <option key={field} value={field}>{label}</option>)}
            </select></label>
            <button onClick={() => setDesc(!desc)}>{desc ? 'Descending ↓' : 'Ascending ↑'}</button>
          </div>
          <table>
            <thead>
              <tr>
                <th aria-label="Favorite" />
                {columns.map(([title, field]) => (
                  <th key={field} aria-sort={sort === field ? (desc ? 'descending' : 'ascending') : 'none'}>
                    <button onClick={() => sortBy(field)}>
                      {title} {sort === field ? (desc ? '↓' : '↑') : ''}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matches.map((m) => (
                <tr
                  key={m.symbol}
                  onClick={() => {
                    selectMarket(m)
                    close()
                  }}
                >
                  <td data-label="Favorite">
                    <button
                      aria-label={
                        (favorites.includes(m.symbol) ? 'Remove favorite ' : 'Add favorite ') + m.symbol
                      }
                      onClick={(e) => {
                        e.stopPropagation()
                        favorite(m.symbol)
                      }}
                    >
                      <Star size={13} fill={favorites.includes(m.symbol) ? 'currentColor' : 'none'} />
                    </button>
                  </td>
                  <td data-label="Symbol">
                    <button>
                      <strong>{pairFor(m)}</strong>
                    </button>
                  </td>
                  <td data-label="Last Price">{usd(m.price)}</td>
                  <td data-label="24H Change" className={m.change >= 0 ? 'tt-up' : 'tt-down'}>
                    {m.change > 0 ? '+' : ''}
                    {m.change}%
                  </td>
                  <td data-label="Volume">{m.volume}</td>
                  <td data-label="Cap">{compactUsd(m.cap)}</td>
                  <td data-label="OI">{compactUsd(m.openInterest)}</td>
                </tr>
              ))}
              {!matches.length && (
                <tr>
                  <td colSpan={7} className="table-empty">
                    {sector === 'Favorites' ? 'No favorite markets' : 'No markets found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </TableFrame>
      </div>
    </Modal>
  )
}

export function compactUsd(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value)
}
