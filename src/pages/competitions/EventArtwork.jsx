import { Trophy } from 'lucide-react'

export function EventMark({ event }) {
  return <span className={'ev-mark art-' + event.theme}><Trophy size={23}/></span>
}

export function EventArtwork({ event, large = false }) {
  return <div aria-hidden="true" className={'ev-art art-' + event.theme + (large ? ' ev-art-large' : '')}>
    <div className="ev-art-title">
      <small>AURGATE  /  SIMULATED TOURNAMENT</small>
      <b>{event.prize}</b>
      {large && <em>{event.name}</em>}
    </div>
  </div>
}
