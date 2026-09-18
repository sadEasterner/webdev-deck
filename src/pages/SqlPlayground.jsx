import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLang } from '../i18n'
import { FONTS, PALETTES, useTheme } from '../theme'
import CodeBlock from '../components/CodeBlock'
import {
  buildCreateTableSql,
  buildInsertSql,
  createSqlEngine,
  quoteIdent,
} from '../sql/engine'
import {
  COLUMN_TYPES,
  COPY,
  DEFAULT_QUERY,
  EXAMPLES,
  HELP_SECTIONS,
} from '../sql/content'
import { highlightSql } from '../sql/highlight'

const QUERY_KEY = 'webdev-sql-playground-query'
const IDENT = /^[A-Za-z_][A-Za-z0-9_]*$/

function goHome(e) {
  e.preventDefault()
  window.history.pushState({}, '', '/playground')
  window.dispatchEvent(new PopStateEvent('popstate'))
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
    <div className="top-controls pg-controls" ref={ref}>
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

function SqlEditor({ value, onChange, onRun, label }) {
  const preRef = useRef(null)
  const taRef = useRef(null)
  const highlighted = useMemo(() => highlightSql(value.endsWith('\n') ? value : `${value}\n`), [value])

  const sync = () => {
    if (!preRef.current || !taRef.current) return
    preRef.current.scrollTop = taRef.current.scrollTop
    preRef.current.scrollLeft = taRef.current.scrollLeft
  }

  return (
    <div className="pg-editor" dir="ltr">
      <label className="pg-pane-label" htmlFor="pg-sql">{label}</label>
      <div className="pg-editor__frame">
        <pre
          ref={preRef}
          className="pg-editor__pre"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
        <textarea
          id="pg-sql"
          ref={taRef}
          className="pg-editor__ta"
          value={value}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          onChange={(e) => onChange(e.target.value)}
          onScroll={sync}
          onKeyDown={(e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
              e.preventDefault()
              onRun()
              return
            }
            if (e.key === 'Tab') {
              e.preventDefault()
              const el = e.target
              const start = el.selectionStart
              const end = el.selectionEnd
              const next = `${value.slice(0, start)}  ${value.slice(end)}`
              onChange(next)
              requestAnimationFrame(() => {
                el.selectionStart = el.selectionEnd = start + 2
              })
            }
          }}
        />
      </div>
    </div>
  )
}

function emptyColumn() {
  return { name: '', type: 'TEXT', pk: false, notnull: false, unique: false, autoincrement: false, dflt: '', fk: '' }
}

function AddTableDialog({ copy, schema, onClose, onCreate }) {
  const [name, setName] = useState('')
  const [columns, setColumns] = useState([
    { name: 'id', type: 'INTEGER', pk: true, notnull: true, unique: false, autoincrement: true, dflt: '', fk: '' },
    { name: 'name', type: 'TEXT', pk: false, notnull: true, unique: false, autoincrement: false, dflt: '', fk: '' },
  ])
  const [error, setError] = useState('')
  const fkTargets = (schema || [])
    .filter((table) => table.type === 'table')
    .flatMap((table) => {
      const pks = table.columns.filter((col) => col.pk)
      const targets = pks.length ? pks : table.columns.slice(0, 1)
      return targets.map((col) => `${table.name}.${col.name}`)
    })

  const updateCol = (i, patch) => {
    setColumns((prev) => prev.map((col, idx) => (idx === i ? { ...col, ...patch } : col)))
  }

  const submit = (e) => {
    e.preventDefault()
    const tableName = name.trim()
    if (!IDENT.test(tableName)) {
      setError(copy.needName + ' ' + copy.invalidIdent)
      return
    }
    const named = columns.filter((c) => c.name.trim())
    if (named.length === 0) {
      setError(copy.needColumn)
      return
    }
    if (named.some((c) => !IDENT.test(c.name.trim()))) {
      setError(copy.invalidIdent)
      return
    }
    onCreate(buildCreateTableSql(tableName, named))
  }

  return (
    <div
      className="pg-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pg-add-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="pg-modal__card">
        <h2 id="pg-add-title">{copy.addTableTitle}</h2>
        <form onSubmit={submit}>
          <label className="pg-field">
            {copy.tableName}
            <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
          </label>
          <div className="pg-col-head">
            <span>{copy.columns}</span>
            <button type="button" className="pg-link-btn" onClick={() => setColumns((prev) => [...prev, emptyColumn()])}>
              {copy.addColumn}
            </button>
          </div>
          <div className="pg-col-list">
            {columns.map((col, i) => (
              <div className="pg-col-row" key={i}>
                <input
                  placeholder={copy.colName}
                  value={col.name}
                  onChange={(e) => updateCol(i, { name: e.target.value })}
                />
                <select value={col.type} onChange={(e) => updateCol(i, { type: e.target.value })}>
                  {COLUMN_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <label className="pg-check">
                  <input
                    type="checkbox"
                    checked={col.pk}
                    onChange={(e) => updateCol(i, { pk: e.target.checked, autoincrement: e.target.checked && col.type === 'INTEGER' })}
                  />
                  {copy.colPk}
                </label>
                <label className="pg-check">
                  <input
                    type="checkbox"
                    checked={col.notnull}
                    onChange={(e) => updateCol(i, { notnull: e.target.checked })}
                  />
                  {copy.colNull}
                </label>
                <label className="pg-check">
                  <input
                    type="checkbox"
                    checked={col.unique}
                    onChange={(e) => updateCol(i, { unique: e.target.checked })}
                  />
                  {copy.colUnique}
                </label>
                <input
                  placeholder={copy.colDefault}
                  value={col.dflt}
                  onChange={(e) => updateCol(i, { dflt: e.target.value })}
                />
                <select
                  value={col.fk || ''}
                  onChange={(e) => updateCol(i, { fk: e.target.value })}
                  aria-label={copy.colRef}
                  disabled={col.pk}
                >
                  <option value="">{copy.colRefNone}</option>
                  {fkTargets.map((target) => (
                    <option key={target} value={target}>{target}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className="pg-icon-btn"
                  aria-label="Remove column"
                  onClick={() => setColumns((prev) => (prev.length === 1 ? prev : prev.filter((_, idx) => idx !== i)))}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          {error && <p className="pg-form-error">{error}</p>}
          <div className="pg-modal__actions">
            <button type="button" className="sql-btn" onClick={onClose}>{copy.cancel}</button>
            <button type="submit" className="sql-btn sql-btn--ok">{copy.createTable}</button>
          </div>
        </form>
      </div>
    </div>
  )
}

function headerLabels(columns) {
  const counts = new Map()
  columns.forEach((col) => counts.set(col, (counts.get(col) || 0) + 1))
  const seen = new Map()
  return columns.map((col) => {
    if ((counts.get(col) || 0) < 2) return col
    const n = (seen.get(col) || 0) + 1
    seen.set(col, n)
    return n === 1 ? col : `${col} (${n})`
  })
}

function ResultTable({ set }) {
  const labels = headerLabels(set.columns)
  return (
    <div className="pg-result-table">
      <table className="sql-table">
        <thead>
          <tr>
            {labels.map((col, i) => (
              <th key={`${i}-${col}`}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {set.rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className={`pg-cell pg-cell--${cell.kind}`}>{cell.text}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function HelpPanel({ copy, lang, onClose }) {
  const [q, setQ] = useState('')
  const needle = q.trim().toLowerCase()
  const sections = HELP_SECTIONS.filter((sec) => {
    if (!needle) return true
    const title = sec.title[lang]
    const body = sec.body[lang].join(' ')
    const code = sec.code || ''
    return `${title} ${body} ${code}`.toLowerCase().includes(needle)
  })

  return (
    <div
      className="pg-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pg-help-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="pg-modal__card pg-modal__card--help">
        <header className="pg-help__head">
          <h2 id="pg-help-title">{copy.help}</h2>
          <button type="button" className="pg-icon-btn" onClick={onClose} aria-label={copy.closeHelp}>×</button>
        </header>
        <input
          className="pg-help__search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={copy.helpSearch}
          autoFocus
        />
        <nav className="pg-help__toc">
          {sections.map((sec) => (
            <a key={sec.id} href={`#help-${sec.id}`} onClick={(e) => {
              e.preventDefault()
              document.getElementById(`help-${sec.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              {sec.title[lang]}
            </a>
          ))}
        </nav>
        <div className="pg-help__body">
          {sections.length === 0 && <p className="pg-muted">{copy.noHelpHits}</p>}
          {sections.map((sec) => (
            <article key={sec.id} id={`help-${sec.id}`} className="pg-help__section">
              <h3>{sec.title[lang]}</h3>
              {sec.body[lang].map((para) => (
                <p key={para}>{para}</p>
              ))}
              {sec.code && <CodeBlock lang="sql" code={sec.code} />}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SqlPlayground() {
  const { lang, isRtl, fmtNum } = useLang()
  const copy = COPY[lang] || COPY.en
  const [engine, setEngine] = useState(null)
  const [bootError, setBootError] = useState('')
  const [sql, setSql] = useState(() => {
    try {
      return localStorage.getItem(QUERY_KEY) || DEFAULT_QUERY
    } catch {
      return DEFAULT_QUERY
    }
  })
  const [schema, setSchema] = useState([])
  const [output, setOutput] = useState(null)
  const [busy, setBusy] = useState(false)
  const [helpOpen, setHelpOpen] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [insertValues, setInsertValues] = useState([])
  const engineRef = useRef(null)

  useEffect(() => {
    let cancelled = false
    createSqlEngine()
      .then((eng) => {
        if (cancelled) return
        engineRef.current = eng
        setEngine(eng)
        setSchema(eng.schema())
      })
      .catch((err) => {
        if (!cancelled) setBootError(err?.message || copy.loadError)
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    try {
      localStorage.setItem(QUERY_KEY, sql)
    } catch {
      /* ignore */
    }
  }, [sql])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (addOpen) setAddOpen(false)
      else if (helpOpen) setHelpOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [addOpen, helpOpen])

  const selectedTable = schema.find((t) => t.name === selected && t.type === 'table') || null

  useEffect(() => {
    if (!selectedTable) {
      setInsertValues([])
      return
    }
    setInsertValues(selectedTable.columns.map(() => ''))
  }, [selectedTable?.name]) // eslint-disable-line react-hooks/exhaustive-deps

  const runSql = useCallback(async (text = sql) => {
    const eng = engineRef.current
    if (!eng || busy) return
    setBusy(true)
    const result = eng.exec(text)
    if (result.ok) {
      setSchema(eng.schema())
      await eng.persist()
    }
    setOutput(result)
    setBusy(false)
  }, [sql, busy])

  const browse = (name) => {
    const next = `SELECT * FROM ${quoteIdent(name)} LIMIT 50;`
    setSql(next)
    setSelected(name)
    runSql(next)
  }

  const dropTable = async (name) => {
    if (!window.confirm(copy.dropConfirm(name))) return
    await runSql(`DROP TABLE IF EXISTS ${quoteIdent(name)};`)
    if (selected === name) setSelected(null)
  }

  const resetDb = async () => {
    if (!window.confirm(copy.resetConfirm)) return
    const eng = engineRef.current
    if (!eng) return
    await eng.reset()
    setSchema(eng.schema())
    setOutput(null)
    setSelected(null)
    setSql(DEFAULT_QUERY)
  }

  const createFromForm = async (statement) => {
    setAddOpen(false)
    setSql(statement)
    await runSql(statement)
  }

  const insertRow = async () => {
    if (!selectedTable) return
    const statement = buildInsertSql(selectedTable.name, selectedTable.columns, insertValues)
    setSql(statement)
    await runSql(statement)
  }

  if (bootError) {
    return (
      <div className="pg" dir={isRtl ? 'rtl' : 'ltr'}>
        <p className="pg-boot-error">{copy.loadError} {bootError}</p>
      </div>
    )
  }

  if (!engine) {
    return (
      <div className="pg pg--boot" dir={isRtl ? 'rtl' : 'ltr'}>
        <p>{copy.loading}</p>
      </div>
    )
  }

  return (
    <div className="pg" dir={isRtl ? 'rtl' : 'ltr'}>
      <header className="pg-top">
        <a href="/" className="home-link pg-home" aria-label={copy.back} title={copy.back} onClick={goHome}>⌂</a>
        <div className="pg-brand">
          <p className="pg-kicker">{copy.kicker}</p>
          <h1>{copy.title}</h1>
          <p className="pg-sub">{copy.subtitle}</p>
        </div>
        <div className="pg-actions">
          <button type="button" className="sql-btn sql-btn--ok" onClick={() => runSql()} disabled={busy}>
            {copy.run}
            <small>{copy.runHint}</small>
          </button>
          <button type="button" className="sql-btn" onClick={resetDb}>{copy.reset}</button>
          <button
            type="button"
            className="sql-btn"
            onClick={() => setHelpOpen(true)}
          >
            {copy.help}
          </button>
        </div>
        <PaletteControl />
      </header>

      <div className="pg-body">
        <aside className="pg-side">
          <div className="pg-side__head">
            <h2>{copy.tables}</h2>
            <button type="button" className="sql-btn sql-btn--ok pg-mini" onClick={() => setAddOpen(true)}>
              {copy.addTable}
            </button>
          </div>
          <ul className="pg-tables">
            {schema.map((table) => (
              <li key={table.name} className={selected === table.name ? 'is-on' : ''}>
                <button type="button" className="pg-table-btn" onClick={() => browse(table.name)}>
                  <strong>{table.name}</strong>
                  <span>
                    {table.type === 'view' ? copy.view : copy.rows(table.count ?? 0).replace(/\d+/g, (d) => fmtNum(d))}
                  </span>
                </button>
                <div className="pg-cols">
                  {table.columns.map((col) => (
                    <span key={col.name}>
                      {col.name}
                      <em>{col.type}</em>
                      {col.pk ? <b>{copy.pk}</b> : null}
                      {table.foreignKeys.some((fk) => fk.from === col.name) ? <b className="is-fk">{copy.fk}</b> : null}
                    </span>
                  ))}
                </div>
                {table.type === 'table' && (
                  <div className="pg-table-ops">
                    <button type="button" className="pg-link-btn" onClick={() => browse(table.name)}>{copy.browse}</button>
                    <button type="button" className="pg-link-btn pg-link-btn--danger" onClick={() => dropTable(table.name)}>
                      {copy.dropTable}
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {selectedTable && (
            <form
              className="pg-insert"
              onSubmit={(e) => {
                e.preventDefault()
                insertRow()
              }}
            >
              <h3>{copy.insertRow}</h3>
              <p className="pg-muted">{copy.insertHint}</p>
              {selectedTable.columns.map((col, i) => (
                <label key={col.name} className="pg-field">
                  {col.name}
                  <input
                    value={insertValues[i] ?? ''}
                    onChange={(e) => {
                      const next = [...insertValues]
                      next[i] = e.target.value
                      setInsertValues(next)
                    }}
                    placeholder={col.type}
                  />
                </label>
              ))}
              <button type="submit" className="sql-btn sql-btn--ok">{copy.insert}</button>
            </form>
          )}

          <div className="pg-examples">
            <h2>{copy.examples}</h2>
            {EXAMPLES.map((ex) => (
              <button
                type="button"
                key={ex.id}
                className="pg-example"
                onClick={() => {
                  setSql(ex.sql)
                  runSql(ex.sql)
                }}
              >
                {ex.title[lang]}
              </button>
            ))}
          </div>
          <p className="pg-engine-note">{copy.engineNote}</p>
        </aside>

        <div className="pg-main">
          <SqlEditor value={sql} onChange={setSql} onRun={() => runSql()} label={copy.editorLabel} />
          <section className="pg-results">
            <h2>{copy.results}</h2>
            {!output && <p className="pg-muted">{copy.noResults}</p>}
            {output?.error && (
              <div className="pg-error" role="alert">
                <strong>{copy.error}</strong>
                <pre>{output.error}</pre>
              </div>
            )}
            {output?.ok && output.results.length === 0 && (
              <p className="pg-ok">
                {output.changes ? copy.changed(fmtNum(output.changes)) : copy.finished}
              </p>
            )}
            {output?.ok && output.results.map((set, i) => (
              <div key={i} className="pg-result-block">
                {set.rows.length === 0 ? (
                  <p className="pg-muted">{copy.emptySet}</p>
                ) : (
                  <>
                    <p className="pg-result-meta">{copy.rows(set.rows.length).replace(/\d+/g, (d) => fmtNum(d))}</p>
                    <ResultTable set={set} />
                  </>
                )}
              </div>
            ))}
            {output?.ok && output.changes > 0 && output.results.length > 0 && (
              <p className="pg-ok">{copy.changed(fmtNum(output.changes))}</p>
            )}
          </section>
        </div>

      </div>

      {helpOpen && (
        <HelpPanel
          copy={copy}
          lang={lang === 'fa' ? 'fa' : 'en'}
          onClose={() => setHelpOpen(false)}
        />
      )}

      {addOpen && (
        <AddTableDialog
          copy={copy}
          schema={schema}
          onClose={() => setAddOpen(false)}
          onCreate={createFromForm}
        />
      )}
    </div>
  )
}
