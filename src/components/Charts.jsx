import { useId, useMemo, useState } from 'react'
import { bookLevels, quote, tickFor } from '../pages/trade/marketData'
import { netOf } from '../pages/analytics/statistics'

export function equityHistory(orders, balance) {
  const history = [balance]
  for (const order of [...orders].sort(
    (a, b) => (b.closedAt || b.createdAt) - (a.closedAt || a.createdAt),
  )) {
    if (order.status === 'Closed' || order.status === 'Filled')
      history.push(history.at(-1) - netOf(order))
  }
  return history.reverse()
}

export function Curve({ values, label, comparison = false, bars = false }) {
  const uid = useId()
  const series = values.length > 1 ? values : [values[0] || 0, values[0] || 0]
  const lo = Math.min(...series, bars ? 0 : Infinity)
  const hi = Math.max(...series, bars ? 0 : -Infinity)
  const y = (v) => (hi === lo ? 80 : 148 - (136 * (v - lo)) / (hi - lo))
  const x = (i) => 6 + (i * 588) / (series.length - 1)
  const line = series.map((v, i) => (i ? 'L' : 'M') + x(i) + ' ' + y(v)).join(' ')
  return (
    <svg
      className="ag-curve"
      viewBox="0 0 600 160"
      preserveAspectRatio="none"
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={uid} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".26" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[36, 80, 124].map((h) => (
        <path key={h} d={'M0 ' + h + 'H600'} stroke="#ffffff10" />
      ))}
      {bars ? (
        series.map((v, i) => (
          <rect
            key={i}
            x={((i + 0.12) * 600) / series.length}
            width={456 / series.length}
            y={Math.min(y(v), y(0))}
            height={Math.abs(y(v) - y(0))}
            rx="2"
            fill={v < 0 ? '#df8092' : '#70d4a1'}
          >
            <title>{v.toFixed(2)}</title>
          </rect>
        ))
      ) : (
        <>
          <path d={line + ' V160 H6Z'} fill={'url(#' + uid + ')'} />
          {comparison && (
            <path
              d="M6 132L60 92 78 114 129 106 182 117 230 69 280 82 324 60 376 90 421 82 462 57 500 79 546 66 594 55"
              stroke="#aaa69e"
              fill="none"
              strokeDasharray="6 4"
            />
          )}
          <path
            className="ag-draw"
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            pathLength="1"
          />
          <circle cx="594" cy={y(series.at(-1))} r="4" fill="currentColor" />
        </>
      )}
    </svg>
  )
}

function seriesFor({ symbol, price }, period) {
  let seed = [...(symbol + period)].reduce((a, c) => a * 31 + c.charCodeAt(0), 7)
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const unit = price * { '5m': 0.0006, '15m': 0.001, '1h': 0.002, '4h': 0.003, '1D': 0.009 }[period]
  let last = price
  return Array.from({ length: 72 }, (_, i) => {
    const close = last
    const open = (last = close + (random() - 0.59 + Math.sin(i * 0.44) * 0.28) * unit * 2.1)
    return {
      open,
      close,
      high: Math.max(open, close) + random() * unit,
      low: Math.min(open, close) - random() * unit,
      vol: 6 + random() * 26 + (Math.abs(close - open) / unit) * 10,
    }
  }).reverse()
}

export function Candles({ market, period }) {
  const data = useMemo(() => seriesFor(market, period), [market, period])
  const [index, select] = useState(null)
  const active = data[index] || data.at(-1)
  const high = Math.max(...data.map((c) => c.high)),
    low = Math.min(...data.map((c) => c.low))
  const y = (v) => 16 + ((high - v) * 244) / (high - low)
  const x = (i) => i * 10 + 5
  const fmt = (v) => quote(v, market.price < 10 ? 4 : 2)
  return (
    <div className="ag-candles">
      <div className="ag-ohlc">
        <b>
          {market.symbol} · {period}
        </b>
        {['open', 'high', 'low', 'close'].map((k) => (
          <span key={k}>
            {k[0].toUpperCase()} {fmt(active[k])}
          </span>
        ))}
        <em>SIMULATED</em>
      </div>
      <div className="ag-plot">
        <svg
          viewBox="0 0 720 320"
          preserveAspectRatio="none"
          role="img"
          aria-label={market.symbol + ' simulated candles ' + period}
          onPointerLeave={() => select(null)}
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            select(Math.max(0, Math.min(71, Math.floor((72 * (e.clientX - r.left)) / r.width))))
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={'M0 ' + (16 + i * 61) + 'H720'} stroke="#ffffff10" />
          ))}
          {data.map(({ open, high, low, close, vol }, i) => (
            <g key={i} fill={close >= open ? '#65cda0' : '#e78389'}>
              <rect x={x(i) - 0.55} width="1.1" y={y(high)} height={y(low) - y(high)} />
              <rect
                x={x(i) - 3.35}
                width="6.7"
                y={Math.min(y(open), y(close))}
                height={Math.max(1.4, Math.abs(y(open) - y(close)))}
                rx=".7"
              />
              <rect x={x(i) - 3.35} width="6.7" y={320 - vol} height={vol} opacity=".33" />
            </g>
          ))}
          {index !== null && <path d={'M' + x(index) + ' 0V320'} stroke="#fff9" strokeDasharray="3 4" />}
          <path d={'M0 ' + y(active.close) + 'H720'} stroke="currentColor" strokeDasharray="4 4" />
        </svg>
        {[0, 1, 2, 3, 4].map((i) => (
          <small key={i} style={{ top: (16 + i * 61) / 3.2 + '%' }}>
            {fmt(high - (i * (high - low)) / 4)}
          </small>
        ))}
        <b style={{ top: y(active.close) / 3.2 + '%' }}>{fmt(active.close)}</b>
      </div>
    </div>
  )
}

export function Depth({ market }) {
  const side = (name) => bookLevels(market, tickFor(market), name).map((x) => x.total)
  const bids = side('bids'),
    asks = side('asks'),
    peak = Math.max(...bids, ...asks)
  return (
    <svg
      className="ag-curve"
      viewBox="0 0 240 160"
      preserveAspectRatio="none"
      role="img"
      aria-label="Cumulative order depth"
    >
      {[bids, asks].map((levels, i) => (
        <path
          key={i}
          stroke={i ? '#df8092' : '#70d4a1'}
          fill={i ? '#df809231' : '#70d4a131'}
          d={
            'M120 160' +
            levels
              .map((v, j) => 'H' + (120 + (i ? 1 : -1) * 10 * (j + 1)) + 'V' + (160 - (148 * v) / peak))
              .join('') +
            'V160'
          }
        />
      ))}
    </svg>
  )
}
