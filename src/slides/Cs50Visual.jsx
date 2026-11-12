import { useState } from 'react'
import DirArrow from '../components/DirArrow'
import { useLang } from '../i18n'

/**
 * Shared visual kit for CS50 topic / test / project slides.
 * Types: steps | compare | tree | diagram | mock
 * @param {number} [active] - concept index to highlight
 */
export default function Cs50Visual({ visual, active = 0 }) {
  if (!visual) return null
  switch (visual.type) {
    case 'steps':
      return <StepsVisual visual={visual} active={active} />
    case 'compare':
      return <CompareVisual visual={visual} active={active} />
    case 'tree':
      return <TreeVisual visual={visual} active={active} />
    case 'diagram':
      return <DiagramVisual visual={visual} active={active} />
    case 'mock':
      return <MockVisual visual={visual} active={active} />
    default:
      return null
  }
}

function label(item, fa) {
  if (!item) return ''
  if (typeof item === 'string') return item
  return fa ? item.fa || item.en : item.en || item.fa
}

function StepsVisual({ visual, active }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const nodes = visual.nodes || []
  const [step, setStep] = useState(0)
  const current = visual.steppable ? step : Math.min(active, nodes.length - 1)

  return (
    <div className="cs50-visual cs50-visual--steps interactive">
      <div className="cs50-visual__track">
        {nodes.map((node, i) => (
          <div key={i} className="cs50-visual__item">
            <button
              type="button"
              className={`cs50-visual__node ${i === current ? 'is-current' : ''} ${i <= current ? 'is-lit' : ''}`}
              style={{ animationDelay: `${i * 70}ms` }}
              onClick={() => visual.steppable && setStep(i)}
            >
              <span className="cs50-visual__num">{String(i + 1).padStart(2, '0')}</span>
              <strong>{label(node, fa)}</strong>
            </button>
            {i < nodes.length - 1 && (
              <span className="cs50-visual__arrow" aria-hidden="true">
                <DirArrow kind="forward" />
              </span>
            )}
          </div>
        ))}
      </div>
      {visual.steppable && (
        <button
          type="button"
          className="lib-btn cs50-visual__step"
          onClick={() => setStep((s) => (s + 1) % nodes.length)}
        >
          {fa ? 'قدم بعدی' : 'Step'}
        </button>
      )}
    </div>
  )
}

function CompareVisual({ visual, active }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const left = visual.left || {}
  const right = visual.right || {}
  return (
    <div className="cs50-visual cs50-visual--compare interactive">
      <div className={`cs50-visual__panel ${active === 0 ? 'is-active' : ''}`} style={{ animationDelay: '0ms' }}>
        <strong>{label(left.title, fa)}</strong>
        <ul>
          {(left.items || []).map((item, i) => (
            <li key={i}>{label(item, fa)}</li>
          ))}
        </ul>
      </div>
      <span className="cs50-visual__vs">{fa ? 'در برابر' : 'vs'}</span>
      <div className={`cs50-visual__panel ${active === 1 ? 'is-active' : ''}`} style={{ animationDelay: '70ms' }}>
        <strong>{label(right.title, fa)}</strong>
        <ul>
          {(right.items || []).map((item, i) => (
            <li key={i}>{label(item, fa)}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function TreeVisual({ visual, active }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const rows = visual.rows || []
  return (
    <div className="cs50-visual cs50-visual--tree interactive">
      <ul className="cs50-visual__tree">
        {rows.map((row, i) => {
          const depth = row.depth || 0
          const lit = active === i || (row.highlight && active >= 0)
          return (
            <li
              key={i}
              className={`cs50-visual__row ${lit ? 'is-active' : ''} ${row.muted ? 'is-muted' : ''}`}
              style={{ paddingInlineStart: `${0.4 + depth * 0.9}rem`, animationDelay: `${i * 60}ms` }}
            >
              <span className="cs50-visual__icon" aria-hidden="true">
                {row.kind === 'file' ? '📄' : '📁'}
              </span>
              {row.href ? (
                <a href={row.href} target="_blank" rel="noreferrer">
                  {label(row, fa)}
                </a>
              ) : (
                <span>{label(row, fa)}</span>
              )}
              {row.note && <small>{label(row.note, fa)}</small>}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function DiagramVisual({ visual, active }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const actors = visual.actors || []
  const messages = visual.messages || []
  const msg = messages[Math.min(active, Math.max(0, messages.length - 1))]
  return (
    <div className="cs50-visual cs50-visual--diagram interactive">
      <div className="cs50-visual__actors">
        {actors.map((actor, i) => (
          <div
            key={i}
            className={`cs50-visual__actor ${msg && (msg.from === i || msg.to === i) ? 'is-active' : ''}`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span className="cs50-visual__dot" />
            <strong>{label(actor, fa)}</strong>
          </div>
        ))}
      </div>
      {msg && (
        <p className="cs50-visual__message" key={`${msg.from}-${msg.to}-${active}`}>
          <span>{label(actors[msg.from], fa)}</span>
          <DirArrow kind="forward" />
          <span>{label(actors[msg.to], fa)}</span>
          <em>{label(msg, fa)}</em>
        </p>
      )}
    </div>
  )
}

function MockVisual({ visual, active }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const frames = visual.frames || [visual]
  const frame = frames[Math.min(active, frames.length - 1)] || visual
  return (
    <div className="cs50-visual cs50-visual--mock interactive">
      <div className="cs50-visual__window" style={{ animationDelay: '0ms' }}>
        <div className="cs50-visual__chrome">
          <span /><span /><span />
          {frame.url && <code dir="ltr">{frame.url}</code>}
        </div>
        <div className={`cs50-visual__body ${frame.variant || ''}`}>
          {(frame.lines || []).map((line, i) => (
            <div
              key={i}
              className={`cs50-visual__line ${i === (frame.highlight ?? active) ? 'is-active' : ''}`}
              style={{ animationDelay: `${i * 70}ms` }}
            >
              {label(line, fa)}
            </div>
          ))}
          {frame.html && (
            <div
              className="cs50-visual__html"
              dangerouslySetInnerHTML={{ __html: frame.html }}
            />
          )}
        </div>
      </div>
      {frame.caption && <p className="cs50-visual__caption">{label(frame.caption, fa)}</p>}
    </div>
  )
}
