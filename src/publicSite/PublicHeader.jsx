import { hrefFor } from '../paths'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  ChartCandlestick,
  Check,
  ChevronDown,
  CodeXml,
  Copy,
  Languages,
  Menu,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { navGroups, publicLocale, site } from './links'

import './publicHeader.css'

const languages = { en: 'English', fr: 'Français', es: 'Español' }
const translations = {
  fr: {
    Trading: 'Trading',
    Learn: 'Apprendre',
    Developers: 'Développeurs',
    'Log in': 'Connexion',
    'Sign up': 'S’inscrire',
  },
  es: {
    Trading: 'Trading',
    Learn: 'Aprender',
    Developers: 'Desarrolladores',
    'Log in': 'Iniciar sesión',
    'Sign up': 'Registrarse',
  },
}
const features = {
  Trading: [
    'Markets',
    '160+ perps, trading 24/7',
    'Crypto, stocks, indices, commodities and forex.',
    '/universe',
    ChartCandlestick,
  ],
  Learn: [
    'Featured',
    'Perps prop firms explained for futures traders',
    '',
    '/learn/perps-prop-firms-for-futures-traders',
    BookOpen,
  ],
  Developers: [
    'Developers',
    'API playground',
    'Explore sample requests and practice integrations.',
    '/developers',
    CodeXml,
  ],
}

function MenuContents({ group, tr, mobile = false }) {
  const [eyebrow, title, description, path, Icon] = features[group]
  return (
    <div className={'ph-contents ph-' + group.toLowerCase()}>
      <div className="ph-list">
        {!mobile && <strong>{tr(group)}</strong>}
        {navGroups[group].map(([label, path]) => (
          <Link key={path} to={site(path)}>
            {label}
            {label === 'Max' && <small className="ph-new ph-max-new">New</small>}
          </Link>
        ))}
      </div>
      <Link className="ph-feature" to={site(path)}>
        {!mobile && (
          <div className="ph-feature-art" aria-hidden="true">
            <Icon size={46} strokeWidth={1.6} />
          </div>
        )}
        <div className="ph-feature-copy">
          <small>{eyebrow}</small>
          <b>{title}</b>
          {!mobile && (
            <>
              {description && <span>{description}</span>}
              <em>
                Explore <ArrowRight size={14} />
              </em>
            </>
          )}
        </div>
      </Link>
    </div>
  )
}

function MobileMenu({ tr, close }) {
  const ref = useRef(null)
  const [expanded, setExpanded] = useState('')
  useEffect(() => {
    const dialog = ref.current
    const oldOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => {
      dialog.close()
      document.body.style.overflow = oldOverflow
    }
  }, [])
  return (
    <dialog
      className="ph-drawer"
      ref={ref}
      aria-labelledby="ph-drawer-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onClick={(event) => {
        if (event.target === ref.current && event.clientX < ref.current.getBoundingClientRect().left) close()
      }}
    >
      <h2 id="ph-drawer-title" className="sr-only">
        Menu
      </h2>
      <button className="ph-close" aria-label="Close menu" onClick={close}>
        <X size={22} />
      </button>
      <nav aria-label="Menu">
        {Object.keys(navGroups).map((group) => (
          <section key={group}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded === group}
                aria-controls={'ph-mobile-' + group}
                onClick={() => setExpanded(expanded === group ? '' : group)}
              >
                {tr(group)} <ChevronDown size={16} />
              </button>
            </h3>
            {expanded === group && (
              <div id={'ph-mobile-' + group} role="region" aria-label={group}>
                <MenuContents group={group} tr={tr} mobile />
              </div>
            )}
          </section>
        ))}
      </nav>
      <div className="ph-drawer-account">
        <a className="ph-signup" href={hrefFor("/challenges?size=0")}>
          Start demo
        </a>
        <a href={hrefFor("/dashboard")}>Workspace</a>
      </div>
    </dialog>
  )
}

export function PublicHeader({ promo = true }) {
  const [menu, setMenu] = useState('')
  const [mobile, setMobile] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef(null)
  const menuTimer = useRef(null)
  const copyTimer = useRef(null)
  const locale = publicLocale()
  const tr = (text) => translations[locale]?.[text] || text


  useEffect(() => {
    function dismiss(event) {
      if (event.type === 'keydown' ? event.key === 'Escape' : !ref.current?.contains(event.target))
        setMenu('')
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('keydown', dismiss)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('keydown', dismiss)
      clearTimeout(menuTimer.current)
      clearTimeout(copyTimer.current)
    }
  }, [])
  function scheduleMenu(value, delay) {
    clearTimeout(menuTimer.current)
    menuTimer.current = setTimeout(() => setMenu(value), delay)
  }
  function toggle(value) {
    clearTimeout(menuTimer.current)
    setMenu((current) => (current === value ? '' : value))
  }
  function changeLang(lang) {
    localStorage.setItem('aurgate.public.locale', lang)
    location.reload()
  }
  return (
    <header className="ps-header" ref={ref}>
      <div className="ps-promo">Interactive demo · Simulated accounts only</div>
      <div className="ps-navbar">
        <Link className="ph-brand" aria-label="Aurgate" to="/site/" />
        <nav
          className="ph-nav"
          aria-label="Main"
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse' && menu !== 'lang') scheduleMenu('', 180)
          }}
        >
          {Object.keys(navGroups).map((group) => (
            <div
              className="ph-anchor"
              key={group}
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') scheduleMenu(group, 170)
              }}
            >
              <button
                className="ph-nav-button"
                aria-expanded={menu === group}
                aria-controls={'ph-' + group}
                onClick={() => toggle(group)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault()
                    setMenu(group)
                    requestAnimationFrame(() => document.querySelector('#ph-' + group + ' a')?.focus())
                  }
                }}
              >
                {tr(group)} <ChevronDown size={11} />
              </button>
              {menu === group && (
                <div id={'ph-' + group} className="ph-pop" role="region" aria-label={group}>
                  <MenuContents group={group} tr={tr} />
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="ph-account">
          <div className="ph-anchor">
            <button
              className="ph-nav-button"
              aria-label={languages[locale]}
              aria-haspopup="menu"
              aria-expanded={menu === 'lang'}
              onClick={() => toggle('lang')}
            >
              <Languages size={16} /> {locale.toUpperCase()}
            </button>
            {menu === 'lang' && (
              <div className="ph-languages" role="menu">
                {Object.entries(languages).map(([key, value]) => (
                  <button key={key} role="menuitem" onClick={() => changeLang(key)}>
                    {value}
                    {key === locale && <Check size={14} />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <a className="ph-login" href={hrefFor("/dashboard")}>
            Workspace
          </a>
          <a className="ph-signup" href={hrefFor("/challenges?size=0")}>
            Start demo
          </a>
        </div>
        <button
          className="ph-hamb"
          type="button"
          aria-label="Open menu"
          aria-expanded={mobile}
          onClick={() => {
            setMenu('')
            setMobile(true)
          }}
        >
          <Menu size={23} />
        </button>
      </div>
      {mobile && <MobileMenu tr={tr} close={() => setMobile(false)} />}
    </header>
  )
}
