export function Switch({ label, description, checked, onChange }) {
  return <label className="switch-row"><span><strong>{label}</strong>{description && <small>{description}</small>}</span>
    <input type="checkbox" role="switch" checked={checked} onChange={event => onChange(event.target.checked)} />
  </label>
}
