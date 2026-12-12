import { Banknote, ChartLine, GraduationCap, Scale, ShieldCheck, Users } from 'lucide-react'
import gettingStarted from './data/getting-started.json'
import payouts from './data/payouts.json'
import rules from './data/rules.json'
import affiliates from './data/affiliates.json'
import tradingTerminal from './data/trading-terminal.json'
import transparency from './data/transparency.json'

export const collections = [
  [gettingStarted, GraduationCap],
  [payouts, Banknote],
  [rules, Scale],
  [affiliates, Users],
  [tradingTerminal, ChartLine],
  [transparency, ShieldCheck],
].map(([collection, Icon]) => ({
  ...collection,
  Icon,
  articles: collection.groups.flatMap((group) => group.articles),
}))

export const articleLink = (collection, article) => '/site' + collection.path + '/' + article.slug

const index = collections
  .flatMap((collection) =>
    collection.articles.map((article) => ({
      article,
      collection,
      title: article.question.toLowerCase(),
    })),
  )
  .sort((a, b) => a.article.displayOrder - b.article.displayOrder)

export function searchArticles(query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  return terms.length ? index.filter((row) => terms.every((term) => row.title.includes(term))) : []
}

export const hubCopy = {
  en: {
    label: 'Help Center',
    title: 'How can we help you?',
    search: 'Search for articles…',
    articles: 'articles',
    empty: 'No matching articles.',
  },
  fr: {
    label: "Centre d'Aide",
    title: 'Comment pouvons-nous vous aider ?',
    search: 'Rechercher des articles…',
    articles: 'articles',
    empty: 'Aucun article trouvé.',
  },
  es: {
    label: 'Centro de Ayuda',
    title: '¿Cómo podemos ayudarte?',
    search: 'Buscar artículos…',
    articles: 'artículos',
    empty: 'No se encontraron artículos.',
  },
}
