import { useEffect, useId, useRef, useState } from 'react'
import { Search } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { articleLink, searchArticles } from './collections'

export function ArticleSearch({ copy }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(-1)
  const navigate = useNavigate()
  const id = useId()
  const list = useRef(null)
  const matches = searchArticles(query)
  const visible = open && Boolean(query.trim())

  useEffect(() => {
    if (active >= 0 && visible) list.current?.children[active]?.scrollIntoView({ block: 'nearest' })
  }, [active, visible])

  function keyDown(event) {
    if (event.key === 'Escape') {
      setOpen(false)
      setActive(-1)
      return
    }
    if (!matches.length) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      setOpen(true)
      const next = event.key === 'ArrowDown' ? active + 1 : active <= 0 ? matches.length - 1 : active - 1
      setActive(next % matches.length)
    } else if (event.key === 'Enter' && visible) {
      event.preventDefault()
      const match = matches[Math.max(0, active)]
      navigate(articleLink(match.collection, match.article))
    }
  }
  return (
    <div
      className="pfaq-search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Search size={17} aria-hidden="true" />
      <input
        type="text"
        role="combobox"
        aria-label={copy.search}
        aria-autocomplete="list"
        aria-expanded={visible}
        aria-controls={id}
        aria-activedescendant={visible && active >= 0 ? id + '-' + active : undefined}
        placeholder={copy.search}
        value={query}
        onFocus={() => setOpen(true)}
        onKeyDown={keyDown}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
          setActive(-1)
        }}
      />
      {visible && (
        <div className="pfaq-results" id={id} ref={list} role="listbox" aria-label={copy.articles}>
          {matches.length ? (
            matches.map(({ collection, article }, index) => (
              <Link
                id={id + '-' + index}
                key={article.id}
                to={articleLink(collection, article)}
                role="option"
                aria-selected={index === active}
                onMouseEnter={() => setActive(index)}
              >
                <strong>{article.question}</strong>
                <small>{collection.name}</small>
              </Link>
            ))
          ) : (
            <p role="status">{copy.empty}</p>
          )}
        </div>
      )}
    </div>
  )
}
