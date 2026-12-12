import { CircleHelp } from 'lucide-react'
import { PageHeading, Panel, PanelHeading, RowLink } from '../ui'

export function Help() {
  return <>
    <PageHeading title="Help center" description="Learn how evaluations, funded status and simulated rewards work." />
    <div className="dashboard-grid">
      <Panel><PanelHeading title="Frequently asked questions" />
        <div className="faq">
          <details><summary>How do evaluations work?</summary><p>Each demo evaluation has a profit target and both daily and maximum drawdown limits. You can preview the progression from your account page.</p></details>
          <details><summary>What is a Funded account?</summary><p>Funded is a separate account stage. The demo lets you preview its balances and explore the payout flow with sample funds.</p></details>
          <details><summary>When does the daily limit reset?</summary><p>The sample rulebook uses 00:00 UTC, equivalent to 09:00 in Seoul.</p></details>
          <details><summary>Do demo orders access live markets?</summary><p>The terminal uses sample prices and stores simulated orders inside this browser.</p></details>
        </div>
      </Panel>
      <Panel><PanelHeading title="Explore the workspace" action={<CircleHelp size={20} />} />
        <RowLink to="/challenges">Compare evaluation rules</RowLink>
        <RowLink to="/settings/security">Identity checklist</RowLink>
        <RowLink to="/settings/payouts">Demo payouts</RowLink>
      </Panel>
    </div>
  </>
}
