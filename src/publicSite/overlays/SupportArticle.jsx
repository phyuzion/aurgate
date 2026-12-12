import { ArrowLeft, ExternalLink, Maximize2, Minimize2, X } from 'lucide-react'
import { useState } from 'react'
import { ArticleBody } from '../faq/ArticleBody'

export function SupportArticle({ article, back, close, wide, toggleWide, openRelated }) {
  const [reaction, setReaction] = useState(() =>
    localStorage.getItem('aurgate.public.reaction.' + article.url),
  )
  return (
    <>
      <div className="sc-bar">
        <button aria-label="뒤로 가기" onClick={back}>
          <ArrowLeft />
        </button>
        <button className="sc-right" aria-label={wide ? '창 축소' : '창 확대'} onClick={toggleWide}>
          {wide ? <Minimize2 /> : <Maximize2 />}
        </button>
        <button aria-label="닫기" onClick={close}>
          <X />
        </button>
      </div>
      <article className="sc-article">
        <h1>{article.title}</h1>
        {article.subtitle && <p>{article.subtitle}</p>}
        <small>
          AURGATE Demo
          <br />
          <time dateTime={article.updated}>
            {new Date(article.updated).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              timeZone: 'Asia/Seoul',
            })}
          </time>
        </small>
        <ArticleBody article={article} />
        <div className="sc-reactions">
          답변이 도움되었나요?
          <div role="radiogroup" aria-label="답변이 도움되었나요?">
            {[
              ['😞', 'disappointed reaction'],
              ['😐', 'neutral face reaction'],
              ['😃', 'smiley reaction'],
            ].map(([emoji, label]) => (
              <button
                key={label}
                role="radio"
                aria-label={label}
                aria-checked={reaction === label}
                onClick={() => {
                  setReaction(label)
                  localStorage.setItem('aurgate.public.reaction.' + article.url, label)
                }}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
        <a href={article.url} className="sc-external" target="_blank" rel="noreferrer">
          지원 센터에서 열기 <ExternalLink size={14} />
        </a>
      </article>
    </>
  )
}
