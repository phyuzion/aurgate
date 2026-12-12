import { hrefFor } from '../../paths'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, LifeBuoy, Megaphone, MoveUpRight, X } from 'lucide-react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Button, IconButton, Modal } from '../../ui'
import { settingsPages } from './settingsPages'
import './settings.css'

export function Settings({ state, actions, sectionOverride, onClose }) {
  const { section } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const dialog = useRef(null)
  const body = useRef(null)
  const sidebar = useRef(null)
  const [feedback, setFeedback] = useState(false)
  const [message, setMessage] = useState('')
  const [id, title, , Tab] =
    settingsPages.find(([key]) => key === (sectionOverride || section)) || settingsPages[0]
  const dismiss = () => (onClose ? onClose() : navigate('/dashboard'))
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    return () => el.close()
  }, [])
  useEffect(() => {
    body.current.scrollTop = 0
    const active = sidebar.current.querySelector('[aria-current="page"]')
    active?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }, [id])

  return (
    <dialog
      ref={dialog}
      className="prefs-dialog"
      aria-label="Settings"
      onCancel={(event) => {
        if (event.target === dialog.current) {
          event.preventDefault()
          dismiss()
        }
      }}
      onClick={(event) => {
        if (event.target === dialog.current) dismiss()
      }}
    >
      <div className="prefs-window">
        <aside className="prefs-sidebar">
          <img className="prefs-logo" width="26" src={hrefFor("/brand/aurgate.svg")} alt="Aurgate" />
          <select className="prefs-section-select" aria-label="Settings section" value={id}
            onChange={(e) => navigate('/settings/' + e.target.value, { replace: true, state: location.state })}>
            {settingsPages.map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
          <nav ref={sidebar} aria-label="Settings sections">
            {settingsPages.map(([key, name, Icon]) => (
              <Link
                key={key}
                to={'/settings/' + key}
                state={location.state}
                replace
                aria-current={id === key ? 'page' : undefined}
              >
                <Icon size={15} />
                {name}
              </Link>
            ))}
          </nav>
          <footer>
            <a href={hrefFor("/site/faq")}>
              <LifeBuoy size={15} />
              Get help
              <ArrowUpRight size={13} />
            </a>
            <button onClick={() => setFeedback(true)}>
              <Megaphone size={15} />
              Give feedback
              <ArrowUpRight size={13} />
            </button>
          </footer>
        </aside>
        <section className="prefs-body">
          <header>
            <h2>{title}</h2>
            <IconButton icon={X} label="Close settings" onClick={dismiss} />
          </header>
          <div className="prefs-scroll" ref={body}>
            <Tab key={id} state={state} actions={actions} />
          </div>
        </section>
      </div>
      {feedback && (
        <Modal title="Give feedback" onClose={() => setFeedback(false)}>
          <label className="prefs-field">
            Feedback
            <textarea value={message} onChange={(event) => setMessage(event.target.value)} />
          </label>
          <Button
            disabled={!message.trim()}
            onClick={() => {
              actions.preference('feedbackDraft', message.trim())
              setFeedback(false)
            }}
          >
            Save demo feedback
          </Button>
        </Modal>
      )}
    </dialog>
  )
}
