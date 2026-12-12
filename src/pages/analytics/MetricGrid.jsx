export function MetricGrid({ items }) {
  return (
    <div className="an-metric-grid">
      {items.map(([label, value, sub, action]) => (
        <section key={label}>
          <div className="an-metric-head">
            <span>{label}</span>
            {action}
          </div>
          <strong>{value}</strong>
          {sub && <small>{sub}</small>}
        </section>
      ))}
    </div>
  )
}
