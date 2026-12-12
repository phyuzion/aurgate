import { base } from './paths'
import { engraving } from './brand/filigree'
import '@fontsource-variable/instrument-sans'
import '@fontsource/instrument-serif/latin-400.css'
import './brand/theme.css'
import './brand/glass.css'
import './brand/finish.css'
import { createRoot } from 'react-dom/client'

// A tab can outlive a build and still point at chunks from the previous version.
window.addEventListener('vite:preloadError', (event) => {
  if (!/dynamically imported module|module script|Unable to preload CSS/i.test(String(event.payload)))
    return
  const key = 'aurgate.last-asset-reload'
  const now = Date.now()
  if (now - Number(sessionStorage.getItem(key)) < 30000) return
  sessionStorage.setItem(key, String(now))
  event.preventDefault()
  window.location.reload()
})

document.documentElement.style.setProperty('--engraving', engraving())
// Normalize directory URLs served by GitHub Pages before the routers mount.
if (location.pathname.endsWith('/') && location.pathname !== base + '/') {
  history.replaceState(null, '', location.pathname.slice(0, -1) + location.search + location.hash)
}
const root = createRoot(document.getElementById('root'))
if (
  location.pathname === base + '/' ||
  /^\/site(?:\/|$)/.test(window.location.pathname.slice(base.length))
) {
  import('./publicSite/PublicSite').then(({ PublicSite }) => root.render(<PublicSite />))
} else {
  import('./workspaceEntry').then(({ Workspace }) => root.render(<Workspace />))
}
