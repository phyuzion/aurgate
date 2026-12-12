import { demoPortfolio } from './sample'
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { openOrder, updateLimit, closePosition } from './executions'
import { activationNotices } from './notifications'

const storageKey = 'aurgate.workspace.v1'
const startingState = {
  accounts: [],
  orders: [],
  payouts: [],
  purchases: [],
  cart: [],
  joined: [],
  verified: false,
  signedOut: false,
  profile: { name: 'Demo Trader', public: false },
  preferences: { email: false, events: true, orderType: 'Market', confirm: false },
}

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey))
    if (stored) return { ...startingState, ...stored }
  } catch {
    // The workspace can still run with sample state when browser storage is unavailable.
  }
  return { ...startingState, ...demoPortfolio() }
}

const dateLabel = () => new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'Asia/Seoul' }).format(new Date())
const id = prefix => prefix + '-' + crypto.randomUUID().slice(0, 8).toUpperCase()

export function useWorkspace() {
  const [state, setState] = useState(loadState)
  const [notice, setNotice] = useState(null)
  const [pendingOrder, setPendingOrder] = useState(null)
  const [pendingClose, setPendingClose] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(state)) } catch { /* keep state in memory */ }
  }, [state])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4500)
    return () => clearTimeout(timer)
  }, [notice])

  const flash = message => setNotice({ message })
  const patch = values => setState(current => ({ ...current, ...values }))
  const actions = {
    selectAccount(selectedAccount) { patch({ selectedAccount }) },
    updateAccount(id, values) {
      setState(current => ({ ...current, accounts: current.accounts.map(a => a.id === id ? { ...a, ...values } : a) }))
    },
    deleteDemoAccount() { setState({ ...startingState, signedOut: true }); navigate("/dashboard") },
    setProfile(profile) { patch({ profile }); flash('Profile saved.') },
    verify() { patch({ verified: true }); flash('Demo identity verified.') },
    preference(key, value) { setState(current => ({ ...current, preferences: { ...current.preferences, [key]: value } })) },
    requestPayout(accountId) {
      const paymentId = id('PAY')
      const date = dateLabel()
      setState(current => {
        const account = current.accounts.find(entry => entry.id === accountId && entry.stage === 'Funded')
        if (!current.verified || !account || current.orders.some(order => order.account === accountId && ['Open', 'Filled'].includes(order.status))) return current
        const amount = Math.round((account.equity - account.size) * account.split) / 100
        if (amount < 20) return current
        return { ...current, accounts: current.accounts.map(entry => entry.id === accountId ? { ...entry, equity: entry.size } : entry),
          payouts: [{ id: paymentId, amount, date, status: 'Paid' }, ...current.payouts] }
      })
      flash('Demo payout recorded.')
    },
  }

  function addToCart(plan) {
    const cartId = id('ITEM')
    setState(current => ({ ...current, cart: [...current.cart, { ...plan, cartId }] }))
    flash(plan.name + ' added to cart.')
  }

  function checkout() {
    const date = dateLabel()
    setState(current => {
      if (!current.cart.length) return current
      const additions = current.cart.map(plan => {
        const phases = plan.target.split(' / ').map(value => parseFloat(value))
        return { id: plan.cartId.replace('ITEM', 'AG'), name: plan.name + ' Evaluation', stage: 'Evaluation', size: plan.size,
          equity: plan.size, target: phases[0], phases, daily: Number.isFinite(parseFloat(plan.daily)) ? parseFloat(plan.daily) : null, drawdown: parseFloat(plan.drawdown), split: parseFloat(plan.split) }
      })
      return { ...current, accounts: [...additions, ...current.accounts], cart: [], notifications: activationNotices(current, additions),
        purchases: [...current.cart.map(plan => ({ id: plan.cartId, name: plan.name + ' ' + plan.type, price: plan.price, date })), ...current.purchases] }
    })
    navigate('/dashboard')
    flash('Demo checkout complete. Your evaluation is ready.')
  }

  function startTrial() {
    const accountId = id('AG')
    const account = { id: accountId, name: 'Free Trial', stage: 'Trial', size: 5000, equity: 5000,
      target: 10, phases: [10], daily: 3, drawdown: 6, split: 0, createdAt: Date.now() }
    const receipt = { id: accountId, name: 'Free Trial', price: 0, date: dateLabel() }
    setState(current => ({ ...current, accounts: [account, ...current.accounts], selectedAccount: accountId, notifications: activationNotices(current, [account]), purchases: [receipt, ...current.purchases] }))
    navigate('/dashboard?success=true')
    return account
  }

  function advance(accountId) {
    setState(current => ({ ...current, accounts: current.accounts.map(account => {
      if (account.id !== accountId) return account
      if (account.stage === 'Trial') return { ...account, stage: 'Completed', equity: account.size * (1 + account.target / 100) }
      if (account.stage === 'Evaluation' && account.phases.length > 1) {
        const phases = account.phases.slice(1)
        return { ...account, phases, target: phases[0], equity: account.size }
      }
      if (account.stage === 'Evaluation') return { ...account, stage: 'Passed', equity: account.size * (1 + account.target / 100), target: 0 }
      if (account.stage === 'Passed' && current.verified) return { ...account, stage: 'Funded', name: account.name.replace('Evaluation', 'Funded'), equity: account.size }
      return account
    }) }))
  }

  function join(competitionId) {
    setState(current => current.joined.includes(competitionId) ? current : { ...current, joined: [...current.joined, competitionId] })
    flash('Demo competition joined.')
  }

  function recordOrder(order) {
    const orderId = id('ORD')
    const now = Date.now()
    setState(current => openOrder(current, { ...order, id: orderId }, now))
    flash('Simulated order recorded.')
  }

  const trade = {
    add(order) {
      if (state.preferences.confirm) setPendingOrder(order)
      else recordOrder(order)
    },
    changeOpenOrder(orderId, status) {
      const now = Date.now()
      setState(current => updateLimit(current, orderId, status, now))
      flash('Demo order ' + status.toLowerCase() + '.')
    },
    close(order) {
      setPendingClose(order)
    },
  }

  function settlePosition(exitPrice, percent = 100) {
    const now = Date.now()
    const partialId = id('ORD')
    setState(current => closePosition(current, pendingClose.id, exitPrice, percent, partialId, now))
    setPendingClose(null)
    flash('Position closed.')
  }

  const remove = cartId => setState(current => ({ ...current, cart: current.cart.filter(item => item.cartId !== cartId) }))
  return { state, actions, patch, flash, trade, checkout, addToCart, startTrial, advance, join, remove, notice, setNotice, pendingOrder, setPendingOrder, pendingClose, setPendingClose, recordOrder, settlePosition }
}
