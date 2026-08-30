import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { useTheme, FONTS, PALETTES } from '../theme'
import FilePane from '../playground/git/FilePane'
import GitHelpModal from '../playground/git/GitHelpModal'
import GitTerminal from '../playground/git/GitTerminal'
import GitVisual from '../playground/git/GitVisual'
import DirArrow from '../components/DirArrow'
import {
  checkMissions,
  createInitialState,
  runCommand,
  updateFile,
} from '../playground/git/engine'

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
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [open, fontOpen])

  const current = PALETTES.find((p) => p.id === palette) || PALETTES[0]
  const currentFont = FONTS.find((item) => item.id === font) || FONTS[0]

  return (
    <div className="top-controls playground-controls" ref={ref}>
      <div style={{ position: 'relative' }}>
        <button type="button" className="ctrl-btn ctrl-btn--swatch" onClick={() => { setOpen((o) => !o); setFontOpen(false) }}>
          <span className="ctrl-swatch" />
        </button>
        {open && (
          <div className="palette-menu" role="listbox">
            {PALETTES.map((p) => (
              <button type="button" key={p.id} className={`palette-menu__item ${p.id === palette ? 'palette-menu__item--active' : ''}`} onClick={() => { setPalette(p.id); setOpen(false) }}>
                <span className="palette-menu__dot" style={{ background: p.swatch }} />
                {p.label}
              </button>
            ))}
          </div>
        )}
      </div>
      <div style={{ position: 'relative' }}>
        <button type="button" className="ctrl-btn ctrl-btn--font" onClick={() => { setFontOpen((v) => !v); setOpen(false) }}>Aa</button>
        {fontOpen && (
          <div className="palette-menu font-menu" role="listbox">
            {FONTS.map((item) => (
              <button type="button" key={item.id} className={`palette-menu__item ${item.id === font ? 'palette-menu__item--active' : ''}`} onClick={() => { setFont(item.id); setFontOpen(false) }}>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>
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

export default function GitPlayground() {
  const { t, lang, isRtl } = useLang()
  const fa = lang === 'fa'
  const [state, setState] = useState(createInitialState)
  const stateRef = useRef(state)
  stateRef.current = state

  const [selectedFile, setSelectedFile] = useState('index.html')
  const [dirtyFile, setDirtyFile] = useState(null)
  const [completedMissions, setCompletedMissions] = useState([])
  const [terminalKey, setTerminalKey] = useState(0)
  const [helpOpen, setHelpOpen] = useState(false)

  const missions = useMemo(
    () => [
      t.pgMission1,
      t.pgMission2,
      t.pgMission3,
      t.pgMission4,
      t.pgMission5,
      t.pgMission6,
    ],
    [t],
  )

  const missionDone = useMemo(() => new Set(completedMissions), [completedMissions])

  useEffect(() => {
    const ids = checkMissions(state, completedMissions)
    if (ids.length !== completedMissions.length) {
      setCompletedMissions(ids)
    }
  }, [state, completedMissions])

  const welcome = useMemo(
    () => (fa ? t.pgGitWelcomeFa : t.pgGitWelcomeEn),
    [fa, t],
  )

  const handleRun = useCallback(
    (cmd) => {
      const result = runCommand(stateRef.current, cmd, lang)
      stateRef.current = result.state
      setState(result.state)
      return result
    },
    [lang],
  )

  function handleSave(name, content) {
    setState((s) => updateFile(s, name, content))
    setDirtyFile(name)
    setTimeout(() => setDirtyFile(null), 800)
  }

  function reset() {
    const fresh = createInitialState()
    stateRef.current = fresh
    setState(fresh)
    setCompletedMissions([])
    setSelectedFile('index.html')
    setTerminalKey((k) => k + 1)
  }

  const activeMission = missions.findIndex((_, i) => !missionDone.has(i))

  return (
    <div className="playground-page git-playground" dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="playground-header">
        <div className="playground-header__left">
          <button type="button" className="playground-back" onClick={() => navigate('/playground')}>
            <DirArrow kind="back" />
            {t.pgBackPlayground}
          </button>
          <div>
            <p className="playground-kicker">{t.pgGitKicker}</p>
            <h1 className="playground-title">{t.pgGitTitle}</h1>
          </div>
        </div>
        <div className="playground-header__right">
          <button type="button" className="playground-help" onClick={() => setHelpOpen(true)}>
            {t.pgHelpOpen}
          </button>
          <button type="button" className="playground-reset" onClick={reset}>{t.pgReset}</button>
          <PaletteControl />
          <LangToggle />
        </div>
      </header>

      <aside className="playground-missions">
        <h2>{t.pgMissionsTitle}</h2>
        <ol>
          {missions.map((m, i) => (
            <li key={i} className={missionDone.has(i) ? 'is-done' : activeMission === i ? 'is-active' : ''}>
              {missionDone.has(i) ? '✓ ' : activeMission === i ? <><DirArrow kind="forward" /> </> : null}{m}
            </li>
          ))}
        </ol>
      </aside>

      <main className="playground-layout">
        <FilePane
          files={state.files}
          selected={selectedFile}
          onSelect={setSelectedFile}
          onSave={handleSave}
          dirty={dirtyFile}
        />
        <GitVisual state={state} />
        <div className="playground-terminal-slot">
          <GitTerminal
            key={terminalKey}
            onRun={handleRun}
            welcome={welcome}
            lang={lang}
            initialized={state.initialized}
            branch={state.HEAD}
          />
        </div>
      </main>

      <GitHelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  )
}
