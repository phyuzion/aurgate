import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ArticleBody } from './ArticleBody'

const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export function FaqArticle({ collection, article }) {
  const collectionUrl = '/site' + collection.path
  return (
    <section className="pfaq pfaq-collection pfaq-standalone">
      <div className="pfaq-wrap">
        <nav aria-label="Breadcrumb">
          <Link to="/site/faq">All Collections</Link>
          <ChevronRight size={12} aria-hidden="true" />
          <Link to={collectionUrl}>{collection.name}</Link>
          {article && (
            <>
              <ChevronRight size={12} aria-hidden="true" />
              <span aria-current="page">{article.question}</span>
            </>
          )}
        </nav>
        {article ? (
          <article>
            <header>
              <h1>{article.question}</h1>
              <p>
                Last updated{' '}
                <time dateTime={article.updatedAt}>{dateFormat.format(new Date(article.updatedAt))}</time>
              </p>
            </header>
            <div className="pfaq-answer">
              <ArticleBody article={article} />
            </div>
          </article>
        ) : (
          <h1>Article not found</h1>
        )}
        <div className="pfaq-back-row"><Link className="pfaq-back" to={collectionUrl}>
          <ChevronLeft size={16}/> Back to {collection.name}
        </Link></div>
      </div>
    </section>
  )
}
