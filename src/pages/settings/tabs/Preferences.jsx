import { Group, PreferenceSwitch } from '../Controls'

const categories = [
  ['tradingActivity', 'Trading Activity', 'Order fills, cancellations and position updates.', false],
  ['riskAlerts', 'Risk Alerts', 'Drawdown, daily loss and liquidation warnings.', true],
  ['challengeUpdates', 'Challenge Updates', 'Challenge progress and evaluation results.', true],
  ['milestones', 'Milestones', 'Profit targets, first trade and best day.', true],
  ['fundedAccount', 'Funded Account', 'Payouts, funded account status and profit splits.', true],
]
export function Preferences(props) {
  return (
    <>
      <Group title="General">
        <PreferenceSwitch
          {...props}
          name="feedbackWidget"
          label="Feedback Widget"
          description="Show the floating feedback button on screen."
          initial
        />
      </Group>
      <Group title="Notifications" description="Choose which updates appear in your notification bell.">
        {categories.map(([name, label, description, initial]) => (
          <PreferenceSwitch key={name} {...props} {...{ name, label, description, initial }} />
        ))}
      </Group>
    </>
  )
}
