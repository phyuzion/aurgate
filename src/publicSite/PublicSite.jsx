import { useEffect } from 'react'
import { BrowserRouter, Link, useLocation } from 'react-router-dom'
import { base, hrefFor } from '../paths'
import { PublicHeader } from './PublicHeader'
import { SupportWidget } from './overlays/SupportWidget'
import { publicLocale } from './links'
import { Markets } from './Markets'
import { Pricing } from './Pricing'
import { Resource } from './Resource'
import Faq from './faq/Faq'
import './public.css'
import './overlays/overlays.css'
import './showcase.css'

function Welcome() {
  return (
    <>
      <section className="ag-hero">
        <div>
          <small>AURGATE &nbsp; / &nbsp; TRADING SIMULATOR</small>
          <h1>
            Prove your edge.
            <br />
            <em>Master your risk.</em>
          </h1>
          <p>
            Practice with virtual capital, explore the order book and review each trade. No deposit or
            sign-up required.
          </p>
          <div className="ag-actions">
            <a className="ag-gold" href={hrefFor('/dashboard')}>
              Open workspace ↗
            </a>
            <a href={hrefFor('/challenges')}>Choose a challenge</a>
          </div>
        </div>
        <figure aria-hidden="true">
          <i />
          <i />
          <i />
          <img src={hrefFor('/brand/aurgate.svg')} alt="" />
        </figure>
      </section>
      <div id="pricing" className="ag-pricing">
        <small>01 &nbsp; / &nbsp; EVALUATIONS</small>
        <h2>Choose your next challenge</h2>
        <Pricing />
      </div>
    </>
  )
}

function SiteRoutes() {
  const { pathname, hash } = useLocation()
  const path = pathname.replace(/^\/site/, '').replace(/\/$/, '') || '/'
  useEffect(() => {
    document.documentElement.lang = publicLocale()
    document.body.className = 'public-site'
    document.title =
      'AURGATE · ' + (path === '/' ? 'Trading Demo' : path.split('/').at(-1).replaceAll('-', ' '))
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [path, hash])
  return (
    <>
      <PublicHeader key={path} />
      <div key={path} className="ag-site">
        {path === '/' ? (
          <Welcome />
        ) : path.startsWith('/faq') ? (
          <Faq path={path} locale={publicLocale()} />
        ) : path === '/universe' ? (
          <Markets />
        ) : (
          <Resource path={path} />
        )}
      </div>
      <footer className="ag-footer">
        <Link className="ph-brand" aria-label="Aurgate home" to="/site/" />
        <div>
          {[
            ['Rules', 'rules'],
            ['Help Center', 'faq'],
            ['Markets', 'universe'],
            ['Brand', 'brand'],
            ['Privacy', 'privacy'],
            ['Terms', 'terms'],
            ['Risk', 'risk-disclaimer'],
          ].map(([label, p]) => (
            <Link key={p} to={'/site/' + p}>
              {label}
            </Link>
          ))}
        </div>
        <p>
          Simulated trading only. All balances, trades, results and payouts are examples stored in this
          browser.
        </p>
      </footer>
      <SupportWidget />
    </>
  )
}
export function PublicSite() {
  return (
    <BrowserRouter basename={base || '/'}>
      <SiteRoutes />
    </BrowserRouter>
  )
}
