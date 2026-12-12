import {
  Award,
  Bell,
  CircleDollarSign,
  CreditCard,
  KeyRound,
  Link2,
  LockKeyhole,
  Settings2,
  SlidersHorizontal,
  UserRound,
  Users,
} from 'lucide-react'
import { Account } from './tabs/Account'
import { PurchaseHistory } from './tabs/PurchaseHistory'
import { Payouts } from './tabs/Payouts'
import { Certificates } from './tabs/Certificates'
import { Referrals } from './tabs/Referrals'
import { Connections } from './tabs/Connections'
import { Security } from './tabs/Security'
import { Developer } from './tabs/Developer'
import { Preferences } from './tabs/Preferences'
import { General } from './tabs/General'
import { Trading } from './tabs/Trading'

export const settingsPages = [
  ['account', 'Account', UserRound, Account],
  ['purchases', 'Purchase history', CreditCard, PurchaseHistory],
  ['payouts', 'Payouts', CircleDollarSign, Payouts],
  ['certificates', 'Certificates', Award, Certificates],
  ['referrals', 'Referrals', Users, Referrals],
  ['connections', 'Connections', Link2, Connections],
  ['security', 'Security', LockKeyhole, Security],
  ['developer', 'Developer', KeyRound, Developer],
  ['preferences', 'Preferences', Bell, Preferences],
  ['general', 'Settings', Settings2, General],
  ['trading', 'Trading Settings', SlidersHorizontal, Trading],
]
