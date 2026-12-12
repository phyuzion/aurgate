import { useEffect, useState } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { Candles } from '../../components/Charts'
import { MarketStrip } from './MarketStrip'
import { MarketBook } from './MarketBook'
import { MobileTicket } from './MobileTicket'
import { Activity } from './Activity'
import { AccountStrip } from './AccountStrip'
import { riskAmounts } from './RiskAmounts'
import { OrderEntry } from './OrderEntry'
import { pairFor, symbolFromPair, terminalMarkets } from './marketData'
import './trade.css'

const periods = ['5m', '15m', '1h', '4h', '1D']

export function Trade({ accounts, orders, trade, initialOrderType, preferences = {}, preference }) {
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 680px)').matches
  )
  const [mobileTab, setMobileTab] = useState('Chart')
  const [sheet, setSheet] = useState(false)
  const [allAccounts, setAllAccounts] = useState(false)
  useEffect(() => {
    const match = window.matchMedia('(max-width:680px)')
    const change = () => {
      setMobile(match.matches)
      if (!match.matches) setSheet(false)
    }
    match.addEventListener('change', change)
    return () => match.removeEventListener('change', change)
  }, [])
  const [period, setPeriod] = useState('1h')
  const [activity, setActivity] = useState('Positions')
  const [side, setSide] = useState('Buy')
  const [type, setType] = useState(initialOrderType || 'Market')
  const [price, setPrice] = useState('')
  const [dialog, setDialog] = useState(null)
  const mirror = Boolean(preferences.bookLeftSide)
  const expanded = Boolean(preferences.bookFullHeight)
  const [system, setSystem] = useState(false)
  const market =
    terminalMarkets.find((entry) => entry.symbol === symbolFromPair(params.get('market'))) ||
    terminalMarkets[0]
  const account = accounts.find((entry) => entry.id === (params.get('account') || id)) || accounts[0]
  const accountOrders = account ? orders.filter((order) => order.account === account.id) : []
  const risk = riskAmounts(account, accountOrders)
  function setParam(key, value) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current)
        next.set(key, value)
        return next
      },
      { replace: true }
    )
  }
  useEffect(() => {
    const listener = (e) => {
      if (!e.metaKey && !e.ctrlKey) return
      const key = e.key.toLowerCase()
      if (
        !['/', 'b', 's', 'l', '1', '2', '3', '4', '5', 'h'].includes(key) ||
        document.querySelector('dialog[open]') ||
        /input|select|textarea/i.test(e.target?.tagName)
      )
        return
      e.preventDefault()
      if (key === 'h') preference?.('hidePnl', !preferences.hidePnl)
      else if (key === '/') setDialog('markets')
      else if (key === 'l') {
        if (mobile) setSheet(true)
        setDialog('leverage')
      } else if (key === 'b' || key === 's') setSide(key === 'b' ? 'Buy' : 'Sell')
      else setPeriod(periods[Number(key) - 1])
    }
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [preference, preferences.hidePnl, mobile])
  const ticket = (
    <OrderEntry
      key={market.symbol + ':' + (account?.id || '')}
      market={market}
      account={account}
      mobile={mobile}
      risk={risk}
      preference={preference}
      preferences={preferences}
      orders={accountOrders}
      trade={trade}
      type={type}
      setType={setType}
      price={price}
      setPrice={setPrice}
      side={side}
      setSide={setSide}
      dialog={dialog}
      setDialog={setDialog}
      submitted={(kind) => {
        setActivity(kind === 'Limit' ? 'Open Orders' : 'Positions')
        setSheet(false)
      }}
    />
  )
  return (
    <div className={'tt-page' + (preferences.tradingLayout === 'Compact' ? ' tt-compact' : '')}>
      {account && !mobile && (
        <AccountStrip
          account={account}
          accounts={accounts}
          orders={accountOrders}
          risk={risk}
          choose={(id) => setParam('account', id)}
          preferences={preferences}
        />
      )}
      <div
        data-view={mobile ? mobileTab : undefined}
        className={'tt-root' + (mirror ? ' tt-mirror' : '') + (expanded ? ' tt-extended' : '')}
      >
        <section aria-label="Chart" className="tt-chart">
          <MarketStrip
            market={market}
            dialog={dialog}
            setDialog={setDialog}
            openTicket={() => setSheet(true)}
            preferences={preferences}
            preference={preference}
            selectMarket={(m) => {
              setPrice('')
              setParam('market', pairFor(m))
            }}
          />
          {mobile && (
            <div className="tt-mobile-tabs" role="tablist" aria-label="Market view">
              {['Chart', 'Order Book', 'Trades', 'Depth Chart', 'Info'].map((t) => (
                <button key={t} role="tab" aria-selected={t === mobileTab} onClick={() => setMobileTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          )}
          <div className="tt-chart-shell">
            <div className="tt-chart-periods">
              {periods.map((p) => (
                <button key={p} aria-pressed={p === period} onClick={() => setPeriod(p)}>
                  {p}
                </button>
              ))}
            </div>
            <Candles key={market.symbol+period} market={market} period={period} />
          </div>
        </section>
        <MarketBook
          key={market.symbol}
          market={market}
          mobileTab={mobile ? mobileTab : null}
          onPrice={(p) => {
            if (mobile) setSheet(true)
            setType('Limit')
            setPrice(String(Number(p.toFixed(6))))
          }}
          preferences={preferences}
          preference={preference}
          move={() => preference?.('bookLeftSide', !mirror)}
          extend={() => preference?.('bookFullHeight', !expanded)}
          expanded={expanded}
        />
        {mobile
          ? sheet && (
              <MobileTicket market={market} close={() => setSheet(false)}>
                {ticket}
              </MobileTicket>
            )
          : ticket}
        <Activity
          preference={preference}
          allAccounts={allAccounts}
          setAllAccounts={setAllAccounts}
          accounts={accounts}
          activity={activity}
          setActivity={setActivity}
          orders={allAccounts ? orders : accountOrders}
          account={account}
          trade={trade}
          preferences={preferences}
        />
        <footer className="tt-footer">
          <span>
            <i />
            Simulated feed
          </span>
          <button onClick={() => setSystem(!system)} aria-expanded={system}>
            <i />
            System
          </button>
          <span>Local simulation</span>
          {system && (
            <div className="tt-system-info">
              Trading engine · Online
              <br />
              Pricing · Sample market data
            </div>
          )}
        </footer>
      </div>
    </div>
  )
}
