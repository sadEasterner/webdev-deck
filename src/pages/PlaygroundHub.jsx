import { useLang } from '../i18n'
import DirArrow from '../components/DirArrow'
import { useTheme } from '../theme'
import { FONTS, PALETTES } from '../theme'
import { useState, useRef, useEffect } from 'react'

function PaletteControl() {
  const { palette, setPalette, mode, toggleMode, font, setFont } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open])

  return (
    <div className="top-controls" ref={ref}>
      <button type="button" className="ctrl-btn ctrl-btn--swatch" onClick={() => setOpen((o) => !o)}>
        <span className="ctrl-swatch" />
      </button>
      {open && (
        <div className="palette-menu" style={{ position: 'absolute', top: '100%', right: 0 }}>
          {PALETTES.map((p) => (
            <button type="button" key={p.id} className={`palette-menu__item ${p.id === palette ? 'palette-menu__item--active' : ''}`} onClick={() => { setPalette(p.id); setOpen(false) }}>
              <span className="palette-menu__dot" style={{ background: p.swatch }} />
              {p.label}
            </button>
          ))}
        </div>
      )}
      <button type="button" className="ctrl-btn ctrl-btn--mode" onClick={toggleMode}>{mode === 'dark' ? '☀️' : '🌙'}</button>
    </div>
  )
}

function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <button type="button" className="ctrl-btn ctrl-btn--lang" onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}>
      <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
      <span className="lang-sep">/</span>
      <span className={lang === 'fa' ? 'lang-active' : ''}>فا</span>
    </button>
  )
}

function navigate(path) {
  window.history.pushState({}, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

const LABS = [
  {
    id: 'git',
    path: '/playground/git',
    titleKey: 'pgGitLabTitle',
    blurbKey: 'pgGitLabBlurb',
    accent: '#5a9a5a',
    icon: '⌘',
  },
  {
    id: 'sql',
    path: '/playground/sql',
    titleKey: 'pgSqlLabTitle',
    blurbKey: 'pgSqlLabBlurb',
    accent: '#8fa4b0',
    icon: '▦',
  },
]

function LabCard({ lab }) {
  const { t } = useLang()
  return (
    <a
      className="home-card playground-card"
      href={lab.path}
      onClick={(e) => {
        e.preventDefault()
        navigate(lab.path)
      }}
    >
      <div className="home-card__accent" style={{ background: lab.accent }} />
      <div className="home-card__body">
        <span className="playground-card__icon" aria-hidden="true">{lab.icon}</span>
        <h2 className="home-card__title">{t[lab.titleKey]}</h2>
        <p className="home-card__blurb">{t[lab.blurbKey]}</p>
      </div>
      <div className="home-card__arrow dir-arrow dir-arrow--forward" aria-hidden="true">→</div>
    </a>
  )
}

export default function PlaygroundHub() {
  const { t, isRtl } = useLang()
  return (
    <div className="home-page playground-hub" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="home-controls">
        <button type="button" className="playground-back playground-back--hub" onClick={() => navigate('/')}>
          <DirArrow kind="back" />
          {t.backToHome}
        </button>
        <PaletteControl />
        <LangToggle />
      </div>
      <header className="home-header">
        <p className="home-kicker">{t.pgHubKicker}</p>
        <h1 className="home-title">{t.pgHubTitle}</h1>
        <p className="home-subtitle">{t.pgHubSubtitle}</p>
      </header>
      <main className="home-grid">
        {LABS.map((lab) => (
          <LabCard key={lab.id} lab={lab} />
        ))}
      </main>
      <footer className="home-footer">{t.pgHubFooter}</footer>
    </div>
  )
}
