import { useLang } from '../i18n'
import DirArrow from '../components/DirArrow'
import { useTheme } from '../theme'
import { DECKS } from '../decks'
import { FONTS, PALETTES } from '../theme'
import { useState, useRef, useEffect } from 'react'
import { CourseProgress } from '../slides/library/ui'

function PaletteControl() {
  const { palette, setPalette, mode, toggleMode, font, setFont } = useTheme()
  const [open, setOpen] = useState(false)
  const [fontOpen, setFontOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open && !fontOpen) return
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false)
        setFontOpen(false)
      }
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        setFontOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, fontOpen])

  const current = PALETTES.find((p) => p.id === palette) || PALETTES[0]
  const currentFont = FONTS.find((item) => item.id === font) || FONTS[0]

  return (
    <div className="top-controls" ref={ref}>
      <div style={{ position: 'relative' }}>
        <button
          type="button"
          className="ctrl-btn ctrl-btn--swatch"
          aria-label={`Palette: ${current.label}`}
          aria-expanded={open}
          aria-haspopup="listbox"
          onClick={() => { setOpen((o) => !o); setFontOpen(false) }}
        >
          <span className="ctrl-swatch" />
        </button>
        {open && (
          <div className="palette-menu" role="listbox" aria-label="Color palettes">
            {PALETTES.map((p) => (
              <button
                type="button"
                key={p.id}
                role="option"
                aria-selected={p.id === palette}
                className={`palette-menu__item ${p.id === palette ? 'palette-menu__item--active' : ''}`}
                onClick={() => { setPalette(p.id); setOpen(false) }}
              >
                <span className="palette-menu__dot" style={{ background: p.swatch }} />
                {p.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div style={{ position: 'relative' }}>
        <button
          type="button"
          className="ctrl-btn ctrl-btn--font"
          aria-label={`Font: ${currentFont.label}`}
          aria-expanded={fontOpen}
          aria-haspopup="listbox"
          onClick={() => { setFontOpen((v) => !v); setOpen(false) }}
        >
          Aa
        </button>
        {fontOpen && (
          <div className="palette-menu font-menu" role="listbox" aria-label="Font styles">
            {FONTS.map((item) => (
              <button
                type="button"
                key={item.id}
                role="option"
                aria-selected={item.id === font}
                className={`palette-menu__item font-menu__item ${item.id === font ? 'palette-menu__item--active' : ''}`}
                onClick={() => { setFont(item.id); setFontOpen(false) }}
              >
                <span className="font-menu__sample" data-font-preview={item.id}>{item.sample}</span>
                <span>{item.label}</span>
                {item.id === font && <span className="font-menu__check" aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        className="ctrl-btn ctrl-btn--mode"
        aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        onClick={toggleMode}
      >
        {mode === 'dark' ? '☀️' : '🌙'}
      </button>
    </div>
  )
}

function LangToggle() {
  const { lang, setLang } = useLang()
  return (
    <button
      type="button"
      className="ctrl-btn ctrl-btn--lang"
      aria-label={lang === 'en' ? 'Switch to Persian' : 'Switch to English'}
      onClick={() => setLang(lang === 'en' ? 'fa' : 'en')}
    >
      <span className={lang === 'en' ? 'lang-active' : ''}>EN</span>
      <span className="lang-sep">/</span>
      <span className={lang === 'fa' ? 'lang-active' : ''}>فا</span>
    </button>
  )
}

function DeckCard({ deck }) {
  const { t } = useLang()
  return (
    <a
      className="home-card"
      href={deck.path}
      onClick={(e) => {
        e.preventDefault()
        window.history.pushState({}, '', deck.path)
        window.dispatchEvent(new PopStateEvent('popstate'))
      }}
    >
      <div className="home-card__accent" style={{ background: deck.accentColor }} />
      <div className="home-card__body">
        <h2 className="home-card__title">{t[deck.titleKey]}</h2>
        <p className="home-card__blurb">{t[deck.blurbKey]}</p>
        <span className="home-card__meta">{t[deck.actCountKey](deck.slides.length)}</span>
        {deck.showModuleProgress && <CourseProgress compact />}
      </div>
      <div className="home-card__arrow dir-arrow dir-arrow--forward" aria-hidden="true">→</div>
    </a>
  )
}

function PlaygroundCard() {
  const { t } = useLang()
  return (
    <a
      className="home-card playground-home-card"
      href="/playground"
      onClick={(e) => {
        e.preventDefault()
        window.history.pushState({}, '', '/playground')
        window.dispatchEvent(new PopStateEvent('popstate'))
      }}
    >
      <div className="home-card__accent" style={{ background: '#5a9a5a' }} />
      <div className="home-card__body">
        <h2 className="home-card__title">{t.pgHomeCardTitle}</h2>
        <p className="home-card__blurb">{t.pgHomeCardBlurb}</p>
        <span className="home-card__meta">{t.pgHomeCardMeta}</span>
      </div>
      <div className="home-card__arrow dir-arrow dir-arrow--forward" aria-hidden="true">→</div>
    </a>
  )
}

function SqlPlaygroundCard() {
  const { t } = useLang()
  return (
    <a
      className="home-card"
      href="/playground/sql"
      onClick={(e) => {
        e.preventDefault()
        window.history.pushState({}, '', '/playground/sql')
        window.dispatchEvent(new PopStateEvent('popstate'))
      }}
    >
      <div className="home-card__accent" style={{ background: 'var(--cool)' }} />
      <div className="home-card__body">
        <h2 className="home-card__title">{t.pgSqlLabTitle}</h2>
        <p className="home-card__blurb">{t.pgSqlLabBlurb}</p>
        <span className="home-card__meta">{t.sqlPlaygroundMeta}</span>
      </div>
      <div className="home-card__arrow dir-arrow dir-arrow--forward" aria-hidden="true">→</div>
    </a>
  )
}

export default function Home() {
  const { t, isRtl } = useLang()
  return (
    <div className="home-page" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="home-controls">
        <PaletteControl />
        <LangToggle />
      </div>
      <header className="home-header">
        <p className="home-kicker">{t.homeKicker}</p>
        <h1 className="home-title">{t.homeTitle}</h1>
        <p className="home-subtitle">{t.homeSubtitle}</p>
      </header>
      <main className="home-grid">
        {DECKS.map((deck) => (
          <DeckCard key={deck.id} deck={deck} />
        ))}
        <PlaygroundCard />
        <SqlPlaygroundCard />
      </main>
      <footer className="home-footer">{t.homeFooter}</footer>
    </div>
  )
}
