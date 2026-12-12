import { Activity, ArrowRight, BarChart3, ChevronRight, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { TableFrame } from './components/TableFrame'
import { signed } from './data'

export function Button({ children, to, tone = 'secondary', className = '', ...props }) {
  const styles = 'button button-' + tone + ' ' + className
  if (to) return <Link className={styles} to={to} {...props}>{children}</Link>
  return <button className={styles} type="button" {...props}>{children}</button>
}

export function IconButton({ icon: Icon, label, ...props }) {
  return <button type="button" className="icon-button" aria-label={label} title={label} {...props}><Icon size={18} /></button>
}

export function PageHeading({ title, description, action }) {
  return <header className="page-heading"><div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</header>
}

export function Panel({ children, className = '', ...props }) {
  return <section className={'panel ' + className} {...props}>{children}</section>
}

export function PanelHeading({ title, description, action }) {
  return <header className="panel-heading"><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</header>
}

export function TextLink({ to, children }) {
  return <Link className="text-link" to={to}>{children}<ArrowRight size={15} /></Link>
}

export function Segments({ items, value, onChange, label }) {
  return <div className="segments" role="group" aria-label={label}>{items.map(item => (
    <button type="button" key={item} aria-pressed={value === item} onClick={() => onChange(item)}>{item}</button>
  ))}</div>
}

export function Filter({ label, value, onChange, options }) {
  return <label className="filter"><span>{label}</span><select value={value} onChange={event => onChange(event.target.value)}>
    {options.map(option => <option key={option}>{option}</option>)}
  </select></label>
}

export function Status({ children }) {
  const statusClass = ['Live', 'Funded', 'Paid', 'Active', 'Filled', 'Verified', 'Joined'].includes(children) ? 'status-green' : ''
  return <span className={'status ' + statusClass}>{children}</span>
}

export function Change({ value }) {
  return <span className={value >= 0 ? 'positive' : 'negative'}>{signed(value)}</span>
}

export function Token({ color, children }) {
  return <span aria-hidden="true" className={'token token-' + color}>{children}</span>
}

export function Empty({ icon: Icon = Activity, title, description, action }) {
  return <div className="empty"><span className="empty-icon"><Icon size={20} /></span><strong>{title}</strong>{description && <p>{description}</p>}{action}</div>
}

export function ChartSlot({ title = 'Activity', description }) {
  return <div className="chart-slot">
    <div><BarChart3 size={24} strokeWidth={1.5} /><strong>{title}</strong>{description && <span>{description}</span>}</div>
  </div>
}

export function Table({ columns, rows, empty }) {
  return <TableFrame minimumWidth={columns.length * 96}><table><thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
    <tbody>{rows.map(({ key, cells }) => <tr key={key}>{cells.map((cell, index) => <td key={index} data-label={columns[index] || 'Actions'}>{cell}</td>)}</tr>)}
      {!rows.length && <tr><td colSpan={columns.length} className="table-empty">{empty || 'No records yet.'}</td></tr>}
    </tbody></table></TableFrame>
}

export function Modal({ title, children, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => { if (element.open) element.close() }
  }, [])
  return <dialog ref={dialog} className="modal" onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }} aria-label={title}>
    <div className="modal-inner"><div className="modal-heading"><h2>{title}</h2><IconButton icon={X} label="Close dialog" onClick={onClose} /></div>{children}</div>
  </dialog>
}

export function RowLink({ to, children }) {
  return <Link className="row-link" to={to}>{children}<ChevronRight size={17} /></Link>
}
