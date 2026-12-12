import { Dashboard } from './pages/Dashboard'
import { Analytics } from './pages/Analytics'
import { AccountSummary } from './pages/AccountSummary'
import { Account } from './pages/Account'
import { Trade } from './pages/trade/Trade'
import { Cart } from './pages/Cart'
import { Challenges } from './pages/challenges/Challenges'
import { Competition } from './pages/competitions/Competition'
import { Competitions } from './pages/competitions/Competitions'
import { Leaderboard } from './pages/leaderboard/Leaderboard'
import { Help } from './pages/Help'
import { PublicProfile } from './pages/PublicProfile'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Button, Empty } from './ui'

export function AppRoutes({ workspace, location }) {
  const {state, actions, addToCart, startTrial, checkout, remove, advance, join, trade} = workspace
  return <Routes location={location}>
          <Route path="/" element={<Navigate to="/challenges" replace />} />
          <Route path="/dashboard" element={<Dashboard preferences={state.preferences} selectedAccount={state.selectedAccount} selectAccount={actions.selectAccount} actions={actions} accounts={state.accounts} orders={state.orders} verified={state.verified} />} />
          <Route path="/accounts/:id" element={<Account orders={state.orders} accounts={state.accounts} verified={state.verified} advance={advance} />} />
          <Route path="/a/:id" element={<AccountSummary accounts={state.accounts} orders={state.orders} actions={actions} />} />
          <Route path="/trade/:id?" element={<Trade accounts={state.accounts.filter(account => !['Passed', 'Completed'].includes(account.stage))} orders={state.orders} trade={trade} initialOrderType={state.preferences.orderType} preferences={state.preferences} preference={actions.preference} />} />
          <Route path="/a/:id/:tab" element={<Analytics accounts={state.accounts} orders={state.orders} />} />
          <Route path="/analytics" element={<Analytics accounts={state.accounts} orders={state.orders} />} />
          <Route path="/challenges" element={<Challenges accounts={state.accounts} addToCart={addToCart} startTrial={startTrial} />} />
          <Route path="/cart" element={<Cart cart={state.cart} checkout={checkout} remove={remove} />} />
          <Route path="/competitions" element={<Competitions joined={state.joined} />} />
          <Route path="/competitions/:id" element={<Competition joined={state.joined} join={join} />} />
          <Route path="/leaderboard" element={<Navigate to="/leaderboard/payouts" replace />} />
          <Route path="/leaderboard/payouts" element={<Leaderboard payouts={state.payouts} key="payouts" />} />
          <Route path="/leaderboard/points" element={<Leaderboard key="points" points />} />
          <Route path="/profile" element={<PublicProfile profile={state.profile} accounts={state.accounts} payouts={state.payouts} />} />
          <Route path="/help" element={<Help />} />
          <Route path="*" element={<Empty title="Page unavailable" action={<Button to="/">Back to overview</Button>} />} />
        </Routes>
}
