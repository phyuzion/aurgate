import { useState } from 'react'
import { ArrowLeft, CalendarDays, LockKeyhole, Share2 } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button, Empty, Modal } from '../../ui'
import { events, practiceEvents } from './events'
import { EventArtwork, EventMark } from './EventArtwork'
import { EventStandings } from './EventStandings'
import './competitions.css'

export function Competition({ joined, join }) {
  const { id } = useParams()
  const [share, setShare] = useState(false)
  const [copied, setCopied] = useState(false)
  const event = [...events, ...practiceEvents].find((e) => e.id === id)
  if (!event)
    return <Empty title="Competition unavailable" action={<Button to="/competitions">Go Back</Button>} />
  const isJoined = joined.includes(id)
  return (
    <section className="ev-detail">
      <Link to="/competitions" className="ev-back">
        <ArrowLeft size={14} /> Go Back
      </Link>
      <section className="ev-hero">
        <EventArtwork event={event} large />
        <header>
          <EventMark event={event} />
          <h1>{event.name}</h1>
          <span className="ev-status">{event.status}</span>
          <div className="ev-controls">
            <Button onClick={() => setShare(true)}>
              <Share2 size={14} /> Share
            </Button>
            <Button disabled={event.status === 'Ended' || isJoined} onClick={() => join(id)}>
              {event.status === 'Ended' ? (
                <>
                  <LockKeyhole size={14} /> Ended
                </>
              ) : isJoined ? (
                'Joined'
              ) : (
                'Join demo competition'
              )}
            </Button>
          </div>
        </header>
      </section>
      <div className="ev-detail-grid">
        <div className="ev-main">
          <div className="ev-stats">
            {[
              ['Prize Pool', event.prize + ' ' + event.reward],
              ['Participants', event.entrants + Number(isJoined)],
              ['My Rank', 'Unranked'],
            ].map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <EventStandings event={event} />
        </div>
        <aside className="ev-meta">
          <div>
            <CalendarDays size={22} />
            <strong>{event.start}</strong>
            <small>{event.end && 'to ' + event.end}</small>
          </div>
          <div>
            <h3>Markets</h3>
            <p>All markets{event.leverage && ' · up to ' + event.leverage + 'x'}</p>
          </div>
          <div>
            <h3>Eligibility</h3>
            <p>No requirements — open to everyone.</p>
          </div>
          <div>
            <h3>Prizes</h3>
            {(event.prizes || [event.prize + ' ' + event.reward]).map((prize) => (
              <p key={prize}>{prize}</p>
            ))}
          </div>
        </aside>
      </div>
      {share && (
        <Modal title="Share competition" onClose={() => setShare(false)}>
          <p>{event.name}</p>
          <input
            readOnly
            value={window.location.href}
            aria-label="Competition link"
            onFocus={(e) => e.target.select()}
          />
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(window.location.href)
                setCopied(true)
              } catch {
                setCopied(false)
              }
            }}
          >
            {copied ? 'Copied' : 'Copy link'}
          </Button>
        </Modal>
      )}
    </section>
  )
}
