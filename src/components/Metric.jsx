import { Panel } from '../ui'

export function Metric({ label, value, description, icon: Icon, children }) {
  return <Panel className="metric"><div className="metric-top"><span>{label}</span>{Icon && <Icon size={18} strokeWidth={1.75} />}</div>
    <strong>{value}</strong>{description && <small>{description}</small>}{children}
  </Panel>
}
