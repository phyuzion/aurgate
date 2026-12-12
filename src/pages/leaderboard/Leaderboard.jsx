import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../ui'
import { traders, periods, periodFactor } from './rankings'
import { RankingSummary } from './RankingSummary'
import { RankingTable } from './RankingTable'
import { RankingDialogs } from './RankingDialogs'
import './leaderboard.css'

const pageSize = 20
const sorts = { paid: 'Paid out', spent: 'Spent', net: 'Net' }
export function Leaderboard({ points = false, payouts = [] }) {
  const navigate = useNavigate()
  const [period, setPeriod] = useState('December')
  const [sort, setSort] = useState('paid')
  const [ascending, setAscending] = useState(false)
  const [page, setPage] = useState(0)
  const [trader, setTrader] = useState(null)
  const [dialog, setDialog] = useState(null)
  const factor = periodFactor(period)
  const ranked = [...traders].sort((a, b) => {
    const field = points ? 'points' : sort
    if (a[field] == null || b[field] == null) return Number(a[field] == null) - Number(b[field] == null)
    return (ascending ? 1 : -1) * (a[field] - b[field])
  })
  function sortBy(field) {
    setAscending(field === sort && !ascending)
    setSort(field)
    setPage(0)
  }
  const start = page * pageSize
  return (
    <section className="lb-page">
      <h1 className="sr-only">Leaderboard</h1>
      <nav aria-label="Leaderboards" className="lb-tabs">
        {[
          ['payouts', 'Payouts'],
          ['points', 'Points'],
        ].map(([id, title]) => (
          <Link
            key={id}
            aria-current={points === (id === 'points') ? 'page' : undefined}
            to={'/leaderboard/' + id}
          >
            {title}
          </Link>
        ))}
      </nav>
      <div className={'lb-filters' + (points ? ' lb-points-filter' : '')}>
        <select
          className="lb-section-select"
          aria-label="Leaderboard"
          value={points ? 'points' : 'payouts'}
          onChange={(event) => navigate('/leaderboard/' + event.target.value)}
        >
          <option value="payouts">Payouts</option>
          <option value="points">Points</option>
        </select>
        {!points && (
          <>
            <select
              aria-label="Rank by"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value)
                setAscending(false)
                setPage(0)
              }}
            >
              {Object.entries(sorts).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <select
              aria-label="Period"
              value={period}
              onChange={(e) => {
                setPeriod(e.target.value)
                setPage(0)
              }}
            >
              {periods.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          </>
        )}
      </div>
      <RankingSummary
        points={points}
        period={period}
        factor={factor}
        paid={payouts.reduce((sum, p) => sum + p.amount, 0)}
        showPayouts={() => setDialog('payouts')}
      />
      {points && (
        <button className="lb-rules" onClick={() => setDialog('points')}>
          How Points Work <ArrowRight size={14} />
        </button>
      )}
      <RankingTable
        points={points}
        entries={ranked.slice(start, start + pageSize)}
        start={start}
        sort={sort}
        ascending={ascending}
        sortBy={sortBy}
        onTrader={setTrader}
        factor={factor}
      />
      <div className="pager">
        <Button disabled={!page} onClick={() => setPage(page - 1)}>
          Previous
        </Button>
        <span>
          {page + 1} / {Math.ceil(ranked.length / pageSize)}
        </span>
        <Button disabled={start + pageSize >= ranked.length} onClick={() => setPage(page + 1)}>
          Next
        </Button>
      </div>
      <RankingDialogs
        dialog={dialog}
        trader={trader}
        close={() => {
          setDialog(null)
          setTrader(null)
        }}
        entries={ranked}
        points={points}
        factor={factor}
      />
    </section>
  )
}
