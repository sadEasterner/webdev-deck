import { useMemo, useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

function Shell({ title, kicker, lede, children, className = '' }) {
  return (
    <div className={`slide react-act ${className}`}>
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  )
}

const STUDENTS = [
  { id: 1, name: 'Ada', city: 'Tehran', score: 92 },
  { id: 2, name: 'Linus', city: 'Isfahan', score: 67 },
  { id: 3, name: 'Grace', city: 'Tehran', score: 88 },
]

export function ReactSlide21() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [selected, setSelected] = useState(1)
  const student = STUDENTS.find((s) => s.id === selected)
  return (
    <Shell
      title={fa ? 'State را بالا ببرید' : 'Lift State Up'}
      kicker={fa ? 'پردهٔ XII · الگوهای state' : 'Act XII · state patterns'}
      lede={fa ? 'اگر دو فرزند به یک داده نیاز دارند، state را در والد مشترک نگه دارید.' : 'If two children need the same data, keep state in their shared parent.'}
    >
      <div className="rx-two">
        <div>
          <div className="rx-chips interactive">
            {STUDENTS.map((s) => (
              <button type="button" key={s.id} className={selected === s.id ? 'is-active' : ''} onClick={() => setSelected(s.id)}>
                {s.name}
              </button>
            ))}
          </div>
          <div className="rx-preview-card"><strong>{student.name}</strong><small>{student.city} · {student.score}</small></div>
        </div>
        <CodeBlock lang="jsx" code={`function App() {\n  const [selectedId, setSelectedId] = useState(1);\n  return (\n    <>\n      <StudentList onSelect={setSelectedId} />\n      <StudentDetail id={selectedId} />\n    </>\n  );\n}`} />
      </div>
    </Shell>
  )
}

export function ReactSlide22() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Callback به پایین' : 'Pass Callbacks Down'}
      kicker={fa ? 'رویداد از فرزند به والد' : 'Events bubble up via functions'}
      lede={fa ? 'فرزند event را گزارش می‌دهد؛ والد state را عوض می‌کند.' : 'The child reports the event; the parent updates state.'}
    >
      <div className="rx-tree">
        <div className="is-parent">Parent · setCount</div>
        <i>↓ onIncrement</i>
        <div className="is-child">Child · button click</div>
      </div>
      <CodeBlock lang="jsx" code={`function Child({ onIncrement }) {\n  return <button onClick={onIncrement}>+</button>;\n}\n\n<Child onIncrement={() => setCount(c => c + 1)} />`} />
    </Shell>
  )
}

export function ReactSlide23() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'children برای ترکیب' : 'children for Composition'}
      kicker={fa ? 'اسلات محتوا' : 'Content slots'}
      lede={fa ? 'یک پوسته بسازید و محتوا را به‌صورت children پاس دهید.' : 'Build a shell and pass content as children.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card">
          <small>Card</small>
          <strong>{fa ? 'هر محتوایی اینجا' : 'Any content here'}</strong>
        </div>
        <CodeBlock lang="jsx" code={`function Card({ children }) {\n  return <div className="card">{children}</div>;\n}\n\n<Card>\n  <h2>Ada</h2>\n  <p>Tehran</p>\n</Card>`} />
      </div>
    </Shell>
  )
}

export function ReactSlide24() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [students] = useState(STUDENTS)
  const average = useMemo(
    () => Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length),
    [students]
  )
  return (
    <Shell
      title={fa ? 'state مشتق در برابر state اضافه' : 'Derived vs Extra State'}
      kicker={fa ? 'محاسبه کنید، ذخیره نکنید' : 'Compute, don’t store'}
      lede={fa ? 'اگر می‌توانید از state موجود حساب کنید، state دوم نسازید.' : 'If you can compute it from existing state, do not store a second copy.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card">
          <small>{fa ? 'میانگین (مشتق)' : 'average (derived)'}</small>
          <strong>{average}</strong>
        </div>
        <CodeBlock lang="jsx" code={`// ✅ derived\nconst average = scores.reduce((a, b) => a + b, 0) / scores.length;\n\n// ❌ avoid mirroring\nconst [average, setAverage] = useState(0);`} />
      </div>
    </Shell>
  )
}

export function ReactSlide25() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  return (
    <Shell
      title={fa ? 'به‌روزرسانی تغییرناپذیر' : 'Immutable Updates'}
      kicker={fa ? 'کپی بسازید' : 'Make a copy'}
      lede={fa ? 'آرایه یا آبجکت را درجا عوض نکنید — نسخهٔ تازه بسازید.' : 'Do not mutate arrays or objects in place — create a new version.'}
    >
      <div className="rx-chips interactive">
        <button type="button" className={mode === 0 ? 'is-active' : ''} onClick={() => setMode(0)}>{fa ? 'درست' : 'safe'}</button>
        <button type="button" className={mode === 1 ? 'is-active' : ''} onClick={() => setMode(1)}>{fa ? 'غلط' : 'mutate'}</button>
      </div>
      <CodeBlock
        lang="jsx"
        code={
          mode === 0
            ? `setStudents([...students, newStudent]);\nsetStudents(students.map(s =>\n  s.id === id ? { ...s, city: 'Tabriz' } : s\n));`
            : `// ❌ React may miss the change\nstudents.push(newStudent);\nsetStudents(students);`
        }
      />
    </Shell>
  )
}

export function ReactSlide26() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'آرایه را mutate نکنید' : 'Don’t Mutate Arrays'}
      kicker={fa ? 'push در برابر spread' : 'push vs spread'}
      lede={fa ? 'متدهایی مثل push و splice آرایهٔ اصلی را عوض می‌کنند.' : 'Methods like push and splice change the original array.'}
    >
      <div className="rx-rules">
        <div><span>01</span><strong>push / splice / sort</strong><small>{fa ? 'mutate می‌کنند' : 'mutate'}</small></div>
        <div><span>02</span><strong>map / filter / spread</strong><small>{fa ? 'آرایهٔ تازه' : 'new array'}</small></div>
      </div>
      <CodeBlock lang="jsx" code={`// remove\nsetItems(items.filter((item) => item.id !== id));\n\n// update one\nsetItems(items.map((item) =>\n  item.id === id ? { ...item, done: true } : item\n));`} />
    </Shell>
  )
}

export function ReactSlide27() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'UI را به کامپوننت بشکنید' : 'Split the UI into Components'}
      kicker={fa ? 'تفکر کامپوننتی' : 'Component thinking'}
      lede={fa ? 'هر جعبهٔ بصری واضح می‌تواند یک کامپوننت شود.' : 'Every clear visual box can become a component.'}
    >
      <div className="rx-split">
        {['Header', 'StudentList', 'StudentDetail', 'AddForm'].map((name) => (
          <div key={name}><strong>{name}</strong></div>
        ))}
      </div>
      <CodeBlock lang="jsx" code={`function StudentsPage() {\n  return (\n    <>\n      <Header />\n      <StudentList />\n      <StudentDetail />\n      <AddForm />\n    </>\n  );\n}`} />
    </Shell>
  )
}

export function ReactSlide28() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'state محلی در برابر مشترک' : 'Local vs Shared State'}
      kicker={fa ? 'کجا نگه دارید؟' : 'Where does it live?'}
      lede={fa ? 'اگر فقط یک کامپوننت نیاز دارد، محلی بماند. اگر چندتا، بالا ببرید.' : 'If only one component needs it, keep it local. If many need it, lift it.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card"><small>{fa ? 'محلی' : 'local'}</small><strong>menuOpen</strong><small>{fa ? 'فقط در Header' : 'only in Header'}</small></div>
        <div className="rx-preview-card"><small>{fa ? 'مشترک' : 'shared'}</small><strong>selectedId</strong><small>{fa ? 'List + Detail' : 'List + Detail'}</small></div>
      </div>
    </Shell>
  )
}

export function ReactSlide29() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'چک‌لیست state' : 'State Checklist'}
      kicker={fa ? 'قبل از افزودن useState' : 'Before adding useState'}
      lede={fa ? 'هر state هزینه دارد. اول بپرسید آیا لازم است.' : 'Every piece of state has a cost. Ask if you need it first.'}
    >
      <div className="rx-rules">
        {(fa
          ? ['آیا از props یا state موجود مشتق می‌شود؟', 'آیا با تغییر زمان عوض می‌شود؟', 'آیا بیش از یک کامپوننت لازم دارد؟']
          : ['Can it be derived from props or state?', 'Does it change over time?', 'Do multiple components need it?']
        ).map((q, i) => (
          <div key={q}><span>{String(i + 1).padStart(2, '0')}</span><strong>{q}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function ReactSlide30() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [selected, setSelected] = useState(1)
  const student = STUDENTS.find((s) => s.id === selected)
  return (
    <Shell
      title={fa ? 'تکلیف: فهرست + جزئیات' : 'Capstone: List + Detail'}
      kicker={fa ? 'پایان پردهٔ XII' : 'Act XII finale'}
      lede={fa ? 'انتخاب را در والد نگه دارید و به List و Detail بدهید.' : 'Keep selection in the parent and feed List and Detail.'}
      className="react-act--capstone"
    >
      <div className="rx-two">
        <ul className="rx-list interactive">
          {STUDENTS.map((s) => (
            <li key={s.id} className={selected === s.id ? 'is-active' : ''} onClick={() => setSelected(s.id)} role="button" tabIndex={0}>
              <strong>{s.name}</strong>
            </li>
          ))}
        </ul>
        <div className="rx-preview-card">
          <strong>{student.name}</strong>
          <small>{student.city}</small>
          <span>{student.score}</span>
        </div>
      </div>
      <div className="rx-task">{fa ? 'تحویل: state بالاآمده + callback + جزئیات مشتق‌شده.' : 'Deliver: lifted state + callback + derived detail.'}</div>
    </Shell>
  )
}
