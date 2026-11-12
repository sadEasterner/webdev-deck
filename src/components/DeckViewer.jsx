import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { FONTS, PALETTES, useTheme } from '../theme'

function parseHash(total) {
  const m = window.location.hash.match(/#\/?(\d+)/)
  if (!m) return 0
  const n = parseInt(m[1], 10)
  if (Number.isNaN(n) || n < 1) return 0
  return Math.min(n - 1, total - 1)
}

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
          onClick={() => {
            setOpen((o) => !o)
            setFontOpen(false)
          }}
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
                onClick={() => {
                  setPalette(p.id)
                  setOpen(false)
                }}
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
          onClick={() => {
            setFontOpen((value) => !value)
            setOpen(false)
          }}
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
                onClick={() => {
                  setFont(item.id)
                  setFontOpen(false)
                }}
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
      <LangToggle />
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

const ROMAN_FA = {
  I: '۱', II: '۲', III: '۳', IV: '۴', V: '۵', VI: '۶', VII: '۷', VIII: '۸', IX: '۹', X: '۱۰',
  XI: '۱۱', XII: '۱۲', XIII: '۱۳', XIV: '۱۴', XV: '۱۵', XVI: '۱۶', XVII: '۱۷', XVIII: '۱۸', XIX: '۱۹', XX: '۲۰',
  XXI: '۲۱', XXII: '۲۲', XXIII: '۲۳', XXIV: '۲۴', XXV: '۲۵', XXVI: '۲۶', XXVII: '۲۷', XXVIII: '۲۸', XXIX: '۲۹', XXX: '۳۰',
  XXXI: '۳۱', XXXII: '۳۲',
}

const SESSION_FA = { '1': '۱', '2': '۲', '3': '۳', '4': '۴', '5': '۵', '6': '۶', '7': '۷', '8': '۸' }

export default function DeckViewer({ slides, deck }) {
  const [index, setIndex] = useState(() => parseHash(slides.length))
  const [overview, setOverview] = useState(false)
  const [animKey, setAnimKey] = useState(0)
  const viewportRef = useRef(null)
  const { t, fmtNum, isRtl } = useLang()

  const goTo = useCallback((i) => {
    const next = Math.max(0, Math.min(slides.length - 1, i))
    setIndex(next)
    setAnimKey((k) => k + 1)
    window.location.hash = `#/${next + 1}`
  }, [slides.length])

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    const onHash = () => {
      const i = parseHash(slides.length)
      setIndex(i)
      setAnimKey((k) => k + 1)
    }
    window.addEventListener('hashchange', onHash)
    if (!window.location.hash) {
      window.location.hash = '#/1'
    }
    return () => window.removeEventListener('hashchange', onHash)
  }, [slides.length])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.matches('input, textarea, [contenteditable]')) return
      if (e.key === 'o' || e.key === 'O') {
        e.preventDefault()
        setOverview((o) => !o)
        return
      }
      if (e.key === 'Escape') {
        setOverview(false)
        return
      }
      if (overview) return
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault()
        next()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        prev()
      } else if (e.key === 'Home') {
        e.preventDefault()
        goTo(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        goTo(slides.length - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, goTo, overview, slides.length])

  const slide = slides[index]
  const SlideComponent = slide.Component
  const progress = ((index + 1) / slides.length) * 100
  const counter = fmtNum(index + 1, 2)
  const total = fmtNum(slides.length, 2)
  const actName = t[slide.actNameKey]

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined
    let frame
    let contentObserver
    let lastKey = ''

    const fitSlide = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const content = viewport.querySelector('.slide')
        if (!content) return

        // Measure at natural size (no zoom / height clamp), then fit.
        content.style.zoom = '1'
        content.style.maxHeight = 'none'
        content.style.overflow = 'visible'
        viewport.classList.remove('is-scrollable')

        const cs = getComputedStyle(viewport)
        const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0)
        const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0)
        const availableHeight = Math.max(1, viewport.clientHeight - padY)
        const availableWidth = Math.max(1, viewport.clientWidth - padX)
        const naturalHeight = Math.max(1, content.scrollHeight)
        const naturalWidth = Math.max(1, content.scrollWidth)
        const scale = Math.min(1, availableHeight / naturalHeight, availableWidth / naturalWidth)
        // Keep text readable; if it still won't fit, scroll the viewport.
        const MIN_ZOOM = 0.58
        const nextZoom = Math.max(MIN_ZOOM, scale)
        const scaledH = naturalHeight * nextZoom
        const scaledW = naturalWidth * nextZoom
        const needsScroll = scaledH > availableHeight + 2 || scaledW > availableWidth + 2

        const key = `${nextZoom.toFixed(3)}:${needsScroll}:${index}`
        if (key === lastKey) return
        lastKey = key

        content.style.zoom = String(nextZoom)
        content.style.maxHeight = 'none'
        content.style.overflow = 'visible'

        if (needsScroll) {
          viewport.classList.add('is-scrollable')
        }
        viewport.scrollTop = 0

        if (!contentObserver) {
          contentObserver = new ResizeObserver(() => {
            lastKey = ''
            fitSlide()
          })
          contentObserver.observe(content)
        }
      })
    }

    fitSlide()
    window.addEventListener('resize', fitSlide)
    const viewportObserver = new ResizeObserver(fitSlide)
    viewportObserver.observe(viewport)
    document.fonts?.ready.then(fitSlide)

    // Tab switches / interactive demos change height without a window resize.
    const onInteract = () => {
      lastKey = ''
      fitSlide()
    }
    viewport.addEventListener('click', onInteract)
    viewport.addEventListener('input', onInteract)
    viewport.addEventListener('change', onInteract)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', fitSlide)
      viewport.removeEventListener('click', onInteract)
      viewport.removeEventListener('input', onInteract)
      viewport.removeEventListener('change', onInteract)
      viewportObserver.disconnect()
      contentObserver?.disconnect()
      viewport.classList.remove('is-scrollable')
    }
  }, [index, isRtl, animKey])

  function goHome(e) {
    e.preventDefault()
    window.history.pushState({}, '', '/')
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  return (
    <div className="app">
      <div className="progress" aria-hidden="true">
        <div className="progress__fill" style={{ width: `${progress}%` }} />
      </div>

      <PaletteControl />

      <a
        href="/"
        className="home-link"
        aria-label={t.backToHome}
        title={t.backToHome}
        onClick={goHome}
      >
        ⌂
      </a>

      <div className="nav-zones" aria-hidden="true">
        <div
          className="nav-zone nav-zone--left"
          onClick={(e) => {
            if (e.target.closest('.interactive, button, a, .flip-card, .demo-btn, .bm-legend-item, .bm-margin, .anno, .top-controls, .code-block__copy, .lib-btn, label')) return
            prev()
          }}
        />
        <div
          className="nav-zone nav-zone--right"
          onClick={(e) => {
            if (e.target.closest('.interactive, button, a, .flip-card, .demo-btn, .bm-legend-item, .bm-margin, .anno, .top-controls, .code-block__copy, .lib-btn, label')) return
            next()
          }}
        />
      </div>

      <main className="slide-viewport" ref={viewportRef} dir={isRtl ? 'rtl' : 'ltr'}>
        <SlideComponent key={`${animKey}-${isRtl ? 'fa' : 'en'}`} />
      </main>

      <nav className="slide-nav" aria-label={t.slideNavigation}>
        <button
          type="button"
          className="slide-nav__button"
          onClick={prev}
          disabled={index === 0}
          aria-label={t.previousSlide}
          title={t.previousSlide}
        >
          <span className="slide-nav__icon slide-nav__icon--previous" aria-hidden="true">→</span>
        </button>
        <button
          type="button"
          className="slide-nav__button"
          onClick={next}
          disabled={index === slides.length - 1}
          aria-label={t.nextSlide}
          title={t.nextSlide}
        >
          <span className="slide-nav__icon slide-nav__icon--next" aria-hidden="true">→</span>
        </button>
      </nav>

      <footer className="chrome">
        <span>{actName}</span>
        <span>
          {counter} / {total}
          <span style={{ marginInlineStart: '0.75rem', opacity: 0.6 }}>{t.overviewHint}</span>
        </span>
      </footer>

      {overview && (
        <div className="overview" role="dialog" aria-label="Slide overview" dir={isRtl ? 'rtl' : 'ltr'}>
          <div className="overview__title">{t.overviewTitle}</div>
          <div className="overview__grid">
            {slides.map((s, i) => {
              const title = s.titlePath
                ? t[s.titlePath.split('.')[0]][s.titlePath.split('.')[1]]
                : (isRtl ? s.titleFa : s.titleEn)
              return (
                <button
                  type="button"
                  key={s.id}
                  className={`overview__thumb ${i === index ? 'overview__thumb--active' : ''}`}
                  onClick={() => {
                    goTo(i)
                    setOverview(false)
                  }}
                >
                  <span className="overview__num">
                    {fmtNum(i + 1, 2)} / {total}
                  </span>
                  <span className="overview__label">{title}</span>
                  <span className="overview__act">
                    {deck?.groupStyle === 'session'
                      ? `${t.sessionPrefix} ${isRtl ? (SESSION_FA[s.act] || s.act) : s.act}`
                      : `${t.actPrefix} ${isRtl ? (ROMAN_FA[s.act] || s.act) : s.act}`}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
