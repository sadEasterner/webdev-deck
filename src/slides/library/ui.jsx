import { useEffect, useState } from 'react'
import CodeBlock from '../../components/CodeBlock'
import { useLang } from '../../i18n'
import RequestFlow from './RequestFlow'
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
        ? pick(fa, 'You write this', 'این بخش را خودتان می‌نویسید')
        : pick(fa, 'Django generates this', 'این را خود جنگو می‌سازد')}
    </span>
  )
}

function ChallengeBlock({ challenge, fa }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="lib-challenge interactive">
      <Callout kind="challenge" title={pick(fa, '🎯 Challenge', '🎯 تمرین')}>
        <p>{fa ? challenge.promptFa : challenge.promptEn}</p>
        {challenge.hintEn && (
          <p className="lib-hint">{fa ? challenge.hintFa : challenge.hintEn}</p>
        )}
        <button type="button" className="lib-btn" onClick={() => setOpen((v) => !v)}>
          {open
            ? pick(fa, 'Hide solution', 'راه‌حل را ببند')
            : pick(fa, 'I tried it — show a solution', 'خودم انجام دادم؛ راه‌حل را نشان بده')}
        </button>
      </Callout>
      {open && challenge.solution && (
        <CodeBlock
          lang={challenge.lang || 'python'}
          label={pick(fa, 'One possible solution', 'یک راه‌حل نمونه')}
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
          ? pick(fa, 'You are ready for Module 1.', 'برای فصل ۱ آماده‌اید.')
          : pick(fa, 'Check every item you already understand.', 'فقط چیزی را بزنید که واقعاً بلدید.')}
      </p>
    </div>
  )
}

function DebugBlock({ section, fa }) {
  const [show, setShow] = useState(false)
  return (
    <div className="interactive">
      <Callout kind="debug" title={pick(fa, '🐛 Debug this', '🐛 اشکال را پیدا کنید')}>
        <p>{fa ? section.debugFa : section.debugEn}</p>
      </Callout>
      {section.code && (
        <CodeBlock lang={section.codeLang || 'python'} label={section.codeLabel} code={section.code} />
      )}
      <button type="button" className="lib-btn" onClick={() => setShow((v) => !v)}>
        {show ? pick(fa, 'Hide the bug', 'علت را ببند') : pick(fa, 'Reveal the bug', 'علت را نشان بده')}
      </button>
      {show && <p className="lib-bug">{fa ? section.bugFa : section.bugEn}</p>}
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
      <Callout kind="check" title={pick(fa, '✅ You should now be able to', '✅ حالا باید این‌ها را بلد باشید')}>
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
            ? pick(fa, 'Module marked complete', 'این فصل تمام شد')
            : pick(fa, 'Mark this module complete', 'این فصل را تمام‌شده علامت بزن')}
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
        <strong>{pick(fa, 'Django Course', 'دورهٔ جنگو')}</strong>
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

function Section({ section, fa }) {
  switch (section.type) {
    case 'why':
      return (
        <Callout kind="why" title={pick(fa, '💡 Why do we need this?', '💡 چرا به این نیاز داریم؟')}>
          <p>{fa ? section.fa : section.en}</p>
        </Callout>
      )
    case 'concept':
      return (
        <Callout kind="concept" title={pick(fa, '📖 Concept', '📖 مفهوم')}>
          <p>{fa ? section.fa : section.en}</p>
        </Callout>
      )
    case 'progress':
      return <CourseProgress />
    case 'checklist':
      return <Checklist items={section.items} fa={fa} />
    case 'flow':
      return <Flow steps={section.steps} fa={fa} />
    case 'requestFlow':
      return (
        <RequestFlow
          active={section.active}
          captions={section.captions}
          animate={section.animate}
          method={section.method}
          showAuth={section.showAuth}
          showForm={section.showForm}
          compact={section.compact}
        />
      )
    case 'cards':
      return (
        <div className="dj-cards interactive">
          {section.cards.map((card) => (
            <div key={card.label}>
              <strong>{card.label}</strong>
              <small>{fa ? card.fa : card.en}</small>
            </div>
          ))}
        </div>
      )
    case 'try':
      return (
        <Callout kind="try" title={pick(fa, '🧪 Try it', '🧪 خودتان انجام دهید')}>
          <ol className="lib-steps">
            {section.steps.map((s) => (
              <li key={s.en}>{fa ? s.fa : s.en}</li>
            ))}
          </ol>
        </Callout>
      )
    case 'debug':
      return <DebugBlock section={section} fa={fa} />
    case 'code':
      return (
        <div>
          <OriginBadge origin={section.origin} fa={fa} />
          <CodeBlock
            lang={section.codeLang || 'python'}
            label={section.codeLabel}
            code={section.code}
          />
          <Notes notes={section.notes} fa={fa} />
        </div>
      )
    case 'challenge':
      return <ChallengeBlock challenge={section.challenge} fa={fa} />
    case 'checkpoint':
      return <Checkpoint moduleId={section.moduleId} recap={section.recap} fa={fa} />
    default:
      return null
  }
}

export function LibraryLesson({ lesson }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const title = fa ? lesson.fa.title : lesson.en.title
  const kicker = fa ? lesson.fa.kicker : lesson.en.kicker
  const lede = fa ? lesson.fa.lede : lesson.en.lede
  const sections = lesson.sections || []

  return (
    <div className="slide django-act lib-act">
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}

      {sections.map((section, i) => (
        <div className="lib-section" key={`${section.type}-${i}`}>
          <Section section={section} fa={fa} />
        </div>
      ))}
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
