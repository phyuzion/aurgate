import { hrefFor } from '../../paths'
import { useEffect, useState } from 'react'
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  House,
  MessageCircle,
  MessageSquare,
  Search,
  Send,
  X,
} from 'lucide-react'
import { collections, articleLink } from '../faq/collections'
import { SupportArticle } from './SupportArticle'
const help = collections.map(c => ({ title:c.name, description:c.description, articles:c.articles.map(a => ({
  ...a,title:a.question,updated:a.updatedAt,url:hrefFor(articleLink(c,a)),
})) }))
const articles = help.flatMap(c=>c.articles)
const links = [['Trading Rules','/site/rules'],['Explore markets','/site/universe'],['Transparency','/site/transparency']]
const sections = [
  ['홈', House],
  ['메시지', MessageSquare],
  ['도움말', CircleHelp],
]
function getMessages() {
  try {
    const data = JSON.parse(localStorage.getItem('aurgate.public.support.messages'))
    return Array.isArray(data) ? data.filter((s) => typeof s === 'string') : []
  } catch {
    return []
  }
}
function ArticleButtons({ entries, open }) {
  return entries.map((article) => (
    <button key={article.url} onClick={() => open(article)}>
      {article.title}
      <ChevronRight size={14} />
    </button>
  ))
}

export function SupportWidget() {
  const [opened, setOpened] = useState(false)
  const [tab, setTab] = useState('홈')
  const [collection, setCollection] = useState(null)
  const [articleHistory, setArticleHistory] = useState([])
  const article = articleHistory.at(-1)
  function openArticle(next) {
    if (next) setArticleHistory((items) => [...items, next])
  }
  const [query, setQuery] = useState('')
  const [compose, setCompose] = useState(false)
  const [messages, setMessages] = useState(getMessages)
  const [draft, setDraft] = useState(() => localStorage.getItem('aurgate.public.support.draft') || '')
  const [wide, setWide] = useState(false)
  const close = () => setOpened(false)
  useEffect(() => {
    const escape = (e) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) setOpened(false)
    }
    if (opened) document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [opened])
  function selectTab(value) {
    setTab(value)
    setArticleHistory([])
    setCollection(null)
    setCompose(false)
    setQuery('')
    setWide(false)
  }
  function message() {
    selectTab('메시지')
    setCompose(true)
  }
  function submit(e) {
    e.preventDefault()
    if (!draft.trim()) return
    const next = [...messages, draft.trim()]
    setMessages(next)
    localStorage.setItem('aurgate.public.support.messages', JSON.stringify(next))
    setDraft('')
    localStorage.removeItem('aurgate.public.support.draft')
  }
  const results = (collection?.articles || articles).filter((a) =>
    a.title.toLowerCase().includes(query.trim().toLowerCase()),
  )
  return (
    <>
      {opened && (
        <section className={'sc-panel' + (wide ? ' sc-wide' : '')} role="dialog" aria-label="Aurgate 메신저">
          {article ? (
            <SupportArticle
              key={article.url}
              article={article}
              openRelated={(id) => openArticle(articles.find((entry) => entry.id === id))}
              back={() => {
                setArticleHistory((items) => items.slice(0, -1))
                if (articleHistory.length === 1) setWide(false)
              }}
              close={close}
              wide={wide}
              toggleWide={() => setWide(!wide)}
            />
          ) : (
            <>
              {tab === '홈' && (
                <div className="sc-scroll" role="tabpanel" aria-label="홈">
                  <header className="sc-hero">
                    <div>
                      <img src={hrefFor("/brand/aurgate.svg")} alt="Aurgate logo" />
                      <span className="sc-staff">
                        <span role="img" aria-label="Demo">
                          S
                        </span>
                        <span role="img" aria-label="Demo">
                          H
                        </span>
                        <img src={hrefFor("/brand/aurgate.svg")} alt="Aurgate" />
                      </span>
                      <button aria-label="닫기" onClick={close}>
                        <X size={17} />
                      </button>
                    </div>
                    <h1>
                      <span>안녕하세요 👋</span>도움이 필요하신가요?
                    </h1>
                  </header>
                  <div className="sc-home">
                    <button className="sc-card sc-send" onClick={message}>
                      메시지 작성 · 데모용 <Send size={17} />
                    </button>
                    <div className="sc-card sc-help-links">
                      <button onClick={() => selectTab('도움말')}>
                        도움말 검색 <Search size={16} />
                      </button>
                      <ArticleButtons
                        entries={articles.slice(0,4)}
                        open={openArticle}
                      />
                    </div>
                    <div className="sc-card sc-help-links">
                      {links.map(([name, href]) => (
                        <a
                          key={name}
                          href={hrefFor(href)}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel="noreferrer"
                        >
                          {name}
                          <ExternalLink size={14} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {tab === '메시지' && (
                <>
                  <div className="sc-bar">
                    {compose && (
                      <button aria-label="뒤로 가기" onClick={() => setCompose(false)}>
                        <ArrowLeft />
                      </button>
                    )}
                    <h1>{compose ? 'Aurgate' : '메시지'}</h1>
                    <button className="sc-right" aria-label="닫기" onClick={close}>
                      <X />
                    </button>
                  </div>
                  {compose ? (
                    <>
                      <div className="sc-conversation">
                        {messages.map((m, i) => (
                          <p key={i}>{m}</p>
                        ))}
                      </div>
                      <form className="sc-compose" onSubmit={submit}>
                        <label htmlFor="sc-draft">로컬 데모 메시지</label>
                        <div>
                          <textarea
                            id="sc-draft"
                            placeholder="메시지…"
                            value={draft}
                            onChange={(e) => {
                              setDraft(e.target.value)
                              localStorage.setItem('aurgate.public.support.draft', e.target.value)
                            }}
                          />
                          <button type="submit" aria-label="메시지 저장" disabled={!draft.trim()}>
                            <Send size={20} />
                          </button>
                        </div>
                        <small>이 브라우저에만 저장됩니다.</small>
                      </form>
                    </>
                  ) : messages.length ? (
                    <div className="sc-inbox">
                      <button onClick={message}>
                        <strong>Aurgate</strong>
                        <span>{messages.at(-1)}</span>
                      </button>
                    </div>
                  ) : (
                    <div className="sc-empty">
                      <MessageSquare size={35} />
                      <h2>메시지 없음</h2>
                      <p>팀의 메시지가 여기에 표시됩니다</p>
                      <button onClick={message}>
                        메시지 작성 · 데모용 <Send size={15} />
                      </button>
                    </div>
                  )}
                </>
              )}
              {tab === '도움말' && (
                <>
                  <div className="sc-bar">
                    {collection && (
                      <button aria-label="뒤로 가기" onClick={() => setCollection(null)}>
                        <ArrowLeft />
                      </button>
                    )}
                    <h1>도움말</h1>
                    <button className="sc-right" aria-label="닫기" onClick={close}>
                      <X />
                    </button>
                  </div>
                  <div className="sc-directory">
                    <label>
                      <Search size={17} />
                      <input
                        type="search"
                        role="combobox"
                        aria-expanded={Boolean(query)}
                        aria-label="도움말 검색"
                        placeholder="도움말 검색"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </label>
                    {query || collection ? (
                      <>
                        <h2>{query ? '검색 결과' : collection.title}</h2>
                        <div className="sc-help-links">
                          <ArticleButtons entries={results} open={openArticle} />
                          {!results.length && <p>검색 결과가 없습니다.</p>}
                        </div>
                      </>
                    ) : (
                      <>
                        <h2>{help.length} collections</h2>
                        {help.map((c) => (
                          <button className="sc-collection" key={c.title} onClick={() => setCollection(c)}>
                            <strong>{c.title}</strong>
                            <span>{c.description}</span>
                            <small>{c.articles.length}개 자료</small>
                            <ChevronRight size={16} />
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                </>
              )}
              {!compose && (
                <nav className="sc-tabs" role="tablist" aria-label="messenger_sections">
                  {sections.map(([name, Icon]) => (
                    <button
                      key={name}
                      role="tab"
                      aria-selected={tab === name}
                      onClick={() => selectTab(name)}
                    >
                      <Icon size={22} />
                      {name}
                    </button>
                  ))}
                </nav>
              )}
            </>
          )}
        </section>
      )}
      <button
        className="sc-launch"
        type="button"
        aria-label={opened ? '닫기' : 'Open support chat'}
        aria-expanded={opened}
        onClick={() => setOpened(!opened)}
      >
        {opened ? <ChevronDown size={21} /> : <MessageCircle size={22} fill="currentColor" />}
      </button>
    </>
  )
}
