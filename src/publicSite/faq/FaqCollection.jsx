import { useEffect, useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { ArticleBody } from './ArticleBody'

export function FaqCollection({ collection }) {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  const target = (location.hash.slice(1) || params.get('article') || params.get('id') || '').replace(/^faq-answer-/, '')
  const entry = collection.articles.find(
    (article) =>
      article.id === target ||
      article.question
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/-$/, '') === target,
  )
  const [selected, setSelected] = useState(entry?.id)
  useEffect(() => {
    setSelected(entry?.id)
    if (entry) document.getElementById('faq-question-' + entry.id)?.scrollIntoView({ block: 'nearest' })
  }, [entry])
  function toggle(article) {
    setSelected(current => current === article.id ? null : article.id)
  }
  const Icon = collection.Icon
  return (
    <section className="pfaq pfaq-collection">
      <div className="pfaq-wrap">
        <nav aria-label="Breadcrumb">
          <Link to="/site/faq">All Collections</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span>{collection.name}</span>
        </nav>
        <header>
          <span className="pfaq-icon">
            <Icon size={24} />
          </span>
          <h1>{collection.name}</h1>
          <p>{collection.description}</p>
          <small>{collection.articles.length} articles</small>
        </header>
        {collection.groups.map((group, index) => (
          <section key={index} className="pfaq-group">
            {group.name && <h2>{group.name}</h2>}
            <div className="pfaq-accordions">
              {group.articles.map((article) => {
                const expanded = selected === article.id
                return (
                  <div key={article.id} className="pfaq-article">
                    <button
                      id={'faq-question-' + article.id}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={'faq-answer-' + article.id}
                      onClick={() => toggle(article)}
                    >
                      <span>{article.question}</span>
                      <ChevronDown size={16} aria-hidden="true" />
                    </button>
                    <div className="pfaq-answer" id={'faq-answer-' + article.id} hidden={!expanded}>
                      <ArticleBody article={article} />
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  )
}
