import { Curve } from '../../components/Charts'
import { usd } from '../../data'
import { MetricGrid } from './MetricGrid'
import { ratio } from './Overview'
import { duration, mean } from './statistics'

function Breakdown({ title, values, chart }) {
  return (
    <section className="an-card an-breakdown">
      <header>
        <h2>{title}</h2>
      </header>
      {values.map(([label, value]) => (
        <div key={label} className="an-pair">
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
      {chart && <Curve label={title} values={chart} bars />}
    </section>
  )
}
const optionalMoney = (value) => (value === null ? '—' : usd(value))
export function Performance({ stats }) {
  return (
    <>
      <MetricGrid
        items={[
          ['Average Win', optionalMoney(stats.avgWin)],
          ['Average Loss', optionalMoney(stats.avgLoss)],
          ['Best Trade', optionalMoney(stats.best)],
          ['Worst Trade', optionalMoney(stats.worst)],
          ['Sortino Ratio', ratio(stats.sortino)],
          ['Calmar Ratio', ratio(stats.calmar)],
        ]}
      />
      <div className="an-performance">
        <Breakdown
          title="Net P&L"
          values={[
            ['Net P&L', usd(stats.pnl)],
            ['Gross P&L', usd(stats.gross)],
            ['Fees', usd(stats.entryFees + stats.exitFees)],
          ]}
        />
        <Breakdown title="Daily P&L" values={[]} chart={[...stats.byDay.values()]} />
        <Breakdown
          title="Asset Breakdown"
          values={
            stats.byAsset.size
              ? [...stats.byAsset].map(([asset, value]) => [asset, usd(value)])
              : [['No trades yet', '—']]
          }
        />
        <Breakdown
          title="Trade Duration"
          values={[
            ['Average duration', duration(mean(stats.holds))],
            ['Shortest', duration(stats.holds.length ? Math.min(...stats.holds) : null)],
            ['Longest', duration(stats.holds.length ? Math.max(...stats.holds) : null)],
          ]}
        />
        <Breakdown
          title="P&L by Weekday"
          values={['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day, index) => [
            day,
            usd(stats.weekday[index]),
          ])}
        />
        <Breakdown
          title="Fees & Slippage"
          values={[
            ['Entry fees', usd(stats.entryFees)],
            ['Exit fees', usd(stats.exitFees)],
            ['Slippage', usd(stats.slippage)],
          ]}
        />
        <Breakdown
          title="Streak Tracker"
          values={[
            ['Current streak', String(stats.streak.current)],
            ['Longest winning streak', String(stats.streak.best)],
            ['Longest losing streak', String(stats.streak.worst)],
          ]}
        />
      </div>
    </>
  )
}
