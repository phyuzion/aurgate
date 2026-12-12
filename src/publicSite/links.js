export const site = (path) => '/site' + (path === '/' ? '/' : path)
export const navGroups = {
  Trading: [
    ['Challenges', '/#pricing'],
    ['Rules', '/rules'],
    ['Markets', '/universe'],
    ['FAQ', '/faq'],
    ['Max', '/max'],
  ],
  Learn: [
    ['Guides', '/learn'],
    ['Blog', '/blog'],
    ['Transparency', '/transparency'],
  ],
  Developers: [
    ['API Docs', '/developers'],
    ['Builders', '/builders'],
    ['Grant', '/grant'],
    ['Changelog', '/changelog'],
  ],
}
export function publicLocale() {
  try {
    return localStorage.getItem('aurgate.public.locale') || 'en'
  } catch {
    return 'en'
  }
}
