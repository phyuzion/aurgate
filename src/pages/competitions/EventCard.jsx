import { Link } from 'react-router-dom'
import { EventArtwork, EventMark } from './EventArtwork'

export function EventCard({ event, joined = false }) {
  const attendance = event.entrants + Number(joined)
  const percent = event.capacity ? Math.floor((attendance / event.capacity) * 100) : 0
  return (
    <Link className="ev-card" to={'/competitions/' + event.id}>
      <EventArtwork event={event} />
      <span className="ev-status">{joined ? 'Joined' : event.status}</span>
      <div className="ev-card-body">
        <EventMark event={event} />
        <h2>{event.name}</h2>
        <div className="ev-dates">
          <div>
            <small>Dates</small>
            {event.start}
            {event.end && <span>to {event.end}</span>}
          </div>
          <div>
            <small>Participants</small>
            {attendance}
            {event.capacity ? ' / ' + event.capacity : ''}
            {event.capacity && (
              <>
                <i>{percent}%</i>
                <progress value={attendance} max={event.capacity} />
              </>
            )}
          </div>
        </div>
        <div className="ev-prize">
          <small>Prize pool</small>
          <span>
            {event.prize} {event.reward}
          </span>
        </div>
      </div>
    </Link>
  )
}
