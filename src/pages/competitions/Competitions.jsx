import { useState } from 'react'
import { Grid2X2, List, Trophy } from 'lucide-react'
import { Button, Empty, Segments } from '../../ui'
import { events, practiceEvents } from './events'
import { EventCard } from './EventCard'
import './competitions.css'

const filters = ['All', 'Joined', 'Live', 'Upcoming', 'Ended']

export function Competitions({ joined }) {
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('Most recent')
  const [layout, setLayout] = useState('Grid')
  const list = [...practiceEvents, ...events].filter(
    (event) =>
      filter === 'All' || (filter === 'Joined' ? joined.includes(event.id) : event.status === filter),
  )
  if (sort === 'Oldest first') list.reverse()
  if (sort === 'Most participants') list.sort((a, b) => b.entrants - a.entrants)
  return (
    <section className="ev-page">
      <header className="ev-header">
        <h1>Competitions</h1>
        <div className="ev-controls">
          <Segments label="Competition status" items={filters} value={filter} onChange={setFilter} />
          <select
            className="ev-mobile-filter"
            aria-label="Competition status"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            {filters.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
          <select aria-label="Competition order" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>Most recent</option>
            <option>Oldest first</option>
            <option>Most participants</option>
          </select>
          <div className="segments">
            {[
              [Grid2X2, 'Grid'],
              [List, 'List'],
            ].map(([Icon, name]) => (
              <button
                key={name}
                aria-label={name + ' view'}
                aria-pressed={layout === name}
                onClick={() => setLayout(name)}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </header>
      {list.length ? (
        <div className={'ev-grid' + (layout === 'List' ? ' ev-list' : '')}>
          {list.map((event) => (
            <EventCard key={event.id} event={event} joined={joined.includes(event.id)} />
          ))}
        </div>
      ) : (
        <Empty
          icon={Trophy}
          title={
            filter === 'Joined' ? 'No joined competitions' : 'No ' + filter.toLowerCase() + ' competitions'
          }
          action={
            ['Upcoming', 'Live'].includes(filter) && (
              <Button to={'/competitions/' + practiceEvents.find((e) => e.status === filter).id}>
                Open practice competition
              </Button>
            )
          }
        />
      )}
    </section>
  )
}
