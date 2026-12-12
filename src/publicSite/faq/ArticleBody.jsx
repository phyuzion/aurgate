import { hrefFor } from '../../paths'
import { createElement } from 'react'
import { Link } from 'react-router-dom'

function articleNode(node, key) {
  if (typeof node === 'string') return node
  const { tag, href, children } = node
  const contents = children.map(articleNode)
  if (tag === 'a') {
    return href.startsWith('/site/') ? (
      <Link key={key} to={href}>
        {contents}
      </Link>
    ) : (
      <a key={key} href={hrefFor(href)} rel="noreferrer" target={href.startsWith('https:') ? '_blank' : undefined}>
        {contents}
      </a>
    )
  }
  return createElement(tag, { key }, ...contents)
}

export function ArticleBody({ article }) {
  return article.body.map(articleNode)
}
