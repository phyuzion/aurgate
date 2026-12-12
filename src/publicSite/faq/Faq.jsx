import { Link } from 'react-router-dom'
import { ArticleSearch } from './ArticleSearch'
import { FaqCollection } from './FaqCollection'
import { FaqArticle } from './FaqArticle'
import { collections, hubCopy } from './collections'
import './faq.css'

export default function Faq({ path = '/faq', locale }) {
  const parts = path.split(/[?#]/)[0].split('/').filter(Boolean)
  const slug = parts[1]
  if (slug) {
    const collection = collections.find((item) => item.path === '/faq/' + slug)
    if (collection && parts[2]) {
      const article = collection.articles.find((item) => item.slug === parts[2])
      return <FaqArticle collection={collection} article={article} />
    }
    if (collection) return <FaqCollection key={slug} collection={collection} />
    return (
      <section className="pfaq pfaq-collection">
        <div className="pfaq-wrap">
          <h1>Collection not found</h1>
          <Link to="/site/faq">All Collections</Link>
        </div>
      </section>
    )
  }
  const lang = locale || (typeof document !== 'undefined' && document.documentElement.lang) || 'en'
  const copy = hubCopy[lang.split('-')[0]] || hubCopy.en
  return (
    <section className="pfaq pfaq-hub">
      <header>
        <p>{copy.label}</p>
        <h1>{copy.title}</h1>
        <ArticleSearch copy={copy} />
      </header>
      <div className="pfaq-wrap">
        <div className="pfaq-cards">
          {collections.map((collection) => {
            const Icon = collection.Icon
            return (
              <Link key={collection.path} to={'/site' + collection.path} className="pfaq-card">
                <span className="pfaq-icon">
                  <Icon size={20} />
                </span>
                <span className="pfaq-card-text">
                  <strong>{collection.name}</strong>
                  <span>{collection.description}</span>
                  <small>
                    {collection.articles.length} {copy.articles}
                  </small>
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
