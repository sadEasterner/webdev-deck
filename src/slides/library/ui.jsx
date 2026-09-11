import { useEffect, useState } from 'react'
import CodeBlock from '../../components/CodeBlock'
import { useLang } from '../../i18n'
import {
  getCompletedModules,
  getProgressPercent,
  isModuleComplete,
  LIB_MODULES,
  markModuleComplete,
  PROGRESS_EVENT,
} from './progress'

function pick(fa, enText, faText) {
  return fa ? faText : enText
}

export function Callout({ kind, title, children }) {
  return (
    <div className={`lib-callout lib-callout--${kind}`}>
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  )
}

export function Flow({ steps, fa }) {
  const [active, setActive] = useState(0)
  const current = steps[active]
  return (
    <div className="lib-flow interactive">
      <div className="dj-pipeline">
        {steps.map((step, i) => (
          <button
            type="button"
            key={step.label}
            className={active === i ? 'is-active' : ''}
            onClick={() => setActive(i)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            <strong>{step.label}</strong>
          </button>
        ))}
      </div>
      <p className="lib-flow__detail">{fa ? current.fa : current.en}</p>
    </div>
  )
}

function Notes({ notes, fa }) {
  if (!notes?.length) return null
  return (
    <ol className="lib-notes">
      {notes.map((n) => (
        <li key={n.en}>
          <code>{n.line}</code>
          <span>{fa ? n.fa : n.en}</span>
        </li>
      ))}
    </ol>
  )
}

function OriginBadge({ origin, fa }) {
  if (!origin) return null
  const student = origin === 'student'
  return (
    <span className={`lib-origin ${student ? 'is-student' : 'is-django'}`}>
      {student
        ? pick(fa, 'You write this', 'این را شما می‌نویسید')
        : pick(fa, 'Django generates this', 'Django این را می‌سازد')}
    </span>
  )
}

function ChallengeBlock({ challenge, fa }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="lib-challenge interactive">
      <Callout kind="challenge" title={pick(fa, '🎯 Challenge', '🎯 چالش')}>
        <p>{fa ? challenge.promptFa : challenge.promptEn}</p>
        {challenge.hintEn && (
          <p className="lib-hint">{fa ? challenge.hintFa : challenge.hintEn}</p>
        )}
        <button type="button" className="lib-btn" onClick={() => setOpen((v) => !v)}>
          {open
            ? pick(fa, 'Hide solution', 'پنهان کردن راه‌حل')
            : pick(fa, 'I tried it — show a solution', 'امتحان کردم — راه‌حل را نشان بده')}
        </button>
      </Callout>
      {open && challenge.solution && (
        <CodeBlock
          lang={challenge.lang || 'python'}
          label={pick(fa, 'One possible solution', 'یک راه‌حل ممکن')}
          code={challenge.solution}
        />
      )}
    </div>
  )
}

function Checklist({ items, fa }) {
  const [checked, setChecked] = useState(() => items.map(() => false))
  const ready = checked.every(Boolean)
  return (
    <div className="lib-checklist interactive">
      {items.map((item, i) => (
        <label key={item.en} className={checked[i] ? 'is-on' : ''}>
          <input
            type="checkbox"
            checked={checked[i]}
            onChange={() => setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)))}
          />
          <span>{fa ? item.fa : item.en}</span>
        </label>
      ))}
      <p className={`lib-ready ${ready ? 'is-ready' : ''}`}>
        {ready
          ? pick(fa, 'You are ready for Module 1.', 'برای پردهٔ ۱ آماده‌اید.')
          : pick(fa, 'Check every item you already understand.', 'هر موردی را که بلدید علامت بزنید.')}
      </p>
    </div>
  )
}

function DebugBlock({ lesson, fa }) {
  const [show, setShow] = useState(false)
  return (
    <div className="interactive">
      <Callout kind="debug" title={pick(fa, '🐛 Debug this', '🐛 این را دیباگ کنید')}>
        <p>{fa ? lesson.debugFa : lesson.debugEn}</p>
      </Callout>
          <CodeBlock lang={lesson.codeLang || 'python'} label={lesson.codeLabel} code={lesson.code} />
      <button type="button" className="lib-btn" onClick={() => setShow((v) => !v)}>
        {show ? pick(fa, 'Hide the bug', 'پنهان کردن باگ') : pick(fa, 'Reveal the bug', 'نمایش باگ')}
      </button>
      {show && <p className="lib-bug">{fa ? lesson.bugFa : lesson.bugEn}</p>}
    </div>
  )
}

function Checkpoint({ moduleId, recap, fa }) {
  const [done, setDone] = useState(() => isModuleComplete(moduleId))
  useEffect(() => {
    const sync = () => setDone(isModuleComplete(moduleId))
    window.addEventListener(PROGRESS_EVENT, sync)
    return () => window.removeEventListener(PROGRESS_EVENT, sync)
  }, [moduleId])

  return (
    <div className="lib-checkpoint interactive">
      <Callout kind="check" title={pick(fa, '✅ You should now be able to', '✅ حالا باید بتوانید')}>
        <ul className="lib-recap">
          {recap.map((item) => (
            <li key={item.en}>
              <span aria-hidden="true">✓</span>
              <span>{fa ? item.fa : item.en}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`lib-btn lib-btn--accent ${done ? 'is-done' : ''}`}
          onClick={() => {
            markModuleComplete(moduleId)
            setDone(true)
          }}
        >
          {done
            ? pick(fa, 'Module marked complete', 'این پرده کامل شد')
            : pick(fa, 'Mark this module complete', 'این پرده را کامل کن')}
        </button>
      </Callout>
    </div>
  )
}

export function CourseProgress({ compact = false }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [done, setDone] = useState(getCompletedModules)
  const [pct, setPct] = useState(getProgressPercent)

  useEffect(() => {
    const sync = () => {
      setDone(getCompletedModules())
      setPct(getProgressPercent())
    }
    window.addEventListener(PROGRESS_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(PROGRESS_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  return (
    <div className={`lib-progress ${compact ? 'is-compact' : ''}`}>
      <div className="lib-progress__head">
        <strong>{pick(fa, 'Django Course', 'دورهٔ Django')}</strong>
        <span>{pct}%</span>
      </div>
      <div className="lib-progress__bar" aria-hidden="true">
        <i style={{ width: `${pct}%` }} />
      </div>
      {!compact && (
        <ol className="lib-progress__list">
          {LIB_MODULES.map((m) => (
            <li key={m.id} className={done.includes(m.id) ? 'is-done' : ''}>
              <span>{done.includes(m.id) ? '✓' : '○'}</span>
              {fa ? m.fa : m.en}
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

export function LibraryLesson({ lesson }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const title = fa ? lesson.fa.title : lesson.en.title
  const kicker = fa ? lesson.fa.kicker : lesson.en.kicker
  const lede = fa ? lesson.fa.lede : lesson.en.lede

  return (
    <div className="slide django-act lib-act">
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}

      {lesson.why && (
        <Callout kind="why" title={pick(fa, '💡 Why do we need this?', '💡 چرا به این نیاز داریم؟')}>
          <p>{fa ? lesson.why.fa : lesson.why.en}</p>
        </Callout>
      )}

      {lesson.concept && (
        <Callout kind="concept" title={pick(fa, '📖 Concept', '📖 مفهوم')}>
          <p>{fa ? lesson.concept.fa : lesson.concept.en}</p>
        </Callout>
      )}

      {lesson.kind === 'progress' && <CourseProgress />}

      {lesson.kind === 'checklist' && <Checklist items={lesson.items} fa={fa} />}

      {lesson.kind === 'flow' && <Flow steps={lesson.steps} fa={fa} />}

      {lesson.kind === 'cards' && (
        <div className="dj-cards interactive">
          {lesson.cards.map((card) => (
            <div key={card.label}>
              <strong>{card.label}</strong>
              <small>{fa ? card.fa : card.en}</small>
            </div>
          ))}
        </div>
      )}

      {lesson.kind === 'try' && (
        <Callout kind="try" title={pick(fa, '🧪 Try it', '🧪 امتحان کنید')}>
          <ol className="lib-steps">
            {lesson.steps.map((s) => (
              <li key={s.en}>{fa ? s.fa : s.en}</li>
            ))}
          </ol>
        </Callout>
      )}

      {lesson.kind === 'debug' && <DebugBlock lesson={lesson} fa={fa} />}

      {lesson.code && lesson.kind !== 'debug' && (
        <div>
          <OriginBadge origin={lesson.origin} fa={fa} />
          <CodeBlock lang={lesson.codeLang || 'python'} label={lesson.codeLabel} code={lesson.code} />
          <Notes notes={lesson.notes} fa={fa} />
        </div>
      )}

      {lesson.kind === 'challenge' && <ChallengeBlock challenge={lesson.challenge} fa={fa} />}

      {lesson.kind === 'checkpoint' && <Checkpoint moduleId={lesson.moduleId} recap={lesson.recap} fa={fa} />}
    </div>
  )
}

export function moduleSlides(lessons, startId, act, actNameKey) {
  return lessons.map((lesson, i) => ({
    id: startId + i,
    act,
    actNameKey,
    titleEn: lesson.en.title,
    titleFa: lesson.fa.title,
    Component: function LibrarySlide() {
      return <LibraryLesson lesson={lesson} />
    },
  }))
}
