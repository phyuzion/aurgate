import { useState } from 'react'
import data from './markets.json'

const columns = [
  'Asset',
  'Price',
  '24h %',
  '24h Volume',
  'Open Interest',
  'Max Leverage',
  'Max Notional',
  'Fill Algo',
  'Fees',
  'Type',
]
const groups = {
  All: '',
  New: 'NEW',
  Crypto: 'CRYPTO',
  Stocks: 'EQ',
  Indices: 'IDX',
  Commodities: 'CMDTY',
  FX: 'FX',
}
const inGroup = (r, key) => key === 'All' || (key === 'New' ? r[0].includes('NEW') : r[9] === groups[key])
function numeric(text) {
  const value = parseFloat(text.replace(/[$,%]/g, ''))
  const factor = { B: 1e9, M: 1e6, K: 1e3 }[text.at(-1)] || 1
  return Number.isFinite(value) ? value * factor : 0
}
export function Markets() {
  const [kind, setKind] = useState('All'),
    [query, setQuery] = useState(''),
    [sort, setSort] = useState({ col: 3, asc: false })
  const rows = data
    .filter((r) => inGroup(r, kind) && r[0].toLowerCase().includes(query.toLowerCase()))
    .sort(
      (a, b) =>
        (sort.asc ? 1 : -1) *
        (sort.col === 0 ? a[0].localeCompare(b[0]) : numeric(a[sort.col]) - numeric(b[sort.col])),
    )
  return (
    <main className="ps-markets">
      <h1>160+ Perpetuals</h1>
      <p>
        {data.length} in the AURGATE market directory <small>Market snapshot</small>
      </p>
      <div className="ps-market-filters">
        <div>
          {Object.keys(groups).map((k) => (
            <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)}>
              {k} ({data.filter((r) => inGroup(r, k)).length})
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search assets..."
          aria-label="Search assets"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <table>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={c}>
                {[0, 2, 3, 4].includes(i) ? (
                  <button onClick={() => setSort({ col: i, asc: sort.col === i ? !sort.asc : i === 0 })}>
                    {c} {sort.col === i ? (sort.asc ? '↑' : '↓') : '↕'}
                  </button>
                ) : (
                  c
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((v, i) => (
                <td
                  key={i}
                  data-label={columns[i]}
                  className={i === 2 ? (v.startsWith('-') ? 'loss' : 'gain') : ''}
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p>No matching assets.</p>}
    </main>
  )
}
