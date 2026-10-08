import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import ReactCategory from './reactCategory'
import { useLang } from '../i18n'

function Shell({ topic, title, kicker, lede, children, className = '' }) {
  return (
    <div className={`slide react-act ${className}`}>
      <ReactCategory topic={topic} />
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
      topic={21}
      title={fa ? 'State را بالا ببرید' : 'Lift State Up'}
      kicker={fa ? 'پردهٔ XII · الگوهای state' : 'Act XII · state patterns'}
      lede={fa ? 'وقتی دو فرزند به یک دادهٔ متغیر نیاز دارند، یک منبع حقیقت در نزدیک‌ترین والد مشترک نگه دارید. مقدار را با props و راه تغییر آن را با callback به فرزندان بدهید.' : 'When two children need the same changing data, keep one source of truth in their nearest common parent. Pass the value through props and callbacks so children can request updates.'}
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
      topic={22}
      title={fa ? 'Callback به پایین' : 'Pass Callbacks Down'}
      kicker={fa ? 'callback از فرزند به والد' : 'Child-to-parent callbacks'}
      lede={fa ? 'callback prop به فرزند اجازهٔ درخواست عمل می‌دهد و والد مالک داده می‌ماند. فراخوانی آن ارتباط صریح است و با bubbling رویداد مرورگر تفاوت دارد. تابع را بدهید و از هندلر فرزند اجرا کنید.' : 'A callback prop lets a child request an action while the parent owns the data. Calling this function is explicit communication, separate from browser event bubbling. Pass the function and run it from the child’s handler.'}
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
      topic={23}
      title={fa ? 'children برای ترکیب' : 'children for Composition'}
      kicker={fa ? 'اسلات محتوا' : 'Content slots'}
      lede={fa ? 'ترکیب از قطعات کوچک رابط بزرگ می‌سازد. JSX تو‌در‌تو با children می‌رسد؛ Card چیدمان و مصرف‌کننده محتوا را تعیین می‌کند. به‌جای تکرار ساختار مشابه از ترکیب استفاده کنید.' : 'Composition builds larger UI from small pieces. Nested JSX arrives through the children prop, so a Card can supply its layout while callers choose the content. Prefer composition to duplicating similar markup.'}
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
  const average = students.length
    ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length)
    : 0
  return (
    <Shell
      topic={24}
      title={fa ? 'state مشتق در برابر state اضافه' : 'Derived vs Extra State'}
      kicker={fa ? 'محاسبه کنید، ذخیره نکنید' : 'Compute, don’t store'}
      lede={fa ? 'دادهٔ مشتق از props یا state موجود مثل جمع یا فهرست فیلترشده حساب می‌شود. به‌جای کپی نیازمند هماهنگی هنگام رندر محاسبه کنید. محاسبهٔ ساده useMemo یا Effect لازم ندارد.' : 'Derived data is calculated from existing props or state, such as a total or filtered list. Compute it during render instead of storing a synchronized copy. Simple calculations do not need useMemo or an Effect.'}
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
      topic={25}
      title={fa ? 'به‌روزرسانی تغییرناپذیر' : 'Immutable Updates'}
      kicker={fa ? 'کپی بسازید' : 'Make a copy'}
      lede={fa ? 'state در React تغییرناپذیر است؛ به‌جای دستکاری قبلی، آرایه یا شیء جدید بسازید. هر سطح تغییرکردهٔ دادهٔ تو‌در‌تو را کپی کنید. برای تغییر از مقدار قبلی شکل تابعی setter را به کار ببرید.' : 'React state is treated as immutable: create a new array or object instead of modifying the old one. Copy each changed level of nested data. When updating from previous state, use the setter’s functional form.'}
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

export { HooksOverview as ReactSlide26 } from './reactOverview'

export function ReactSlide27() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={27}
      title={fa ? 'UI را به کامپوننت بشکنید' : 'Split the UI into Components'}
      kicker={fa ? 'تفکر کامپوننتی' : 'Component thinking'}
      lede={fa ? 'صفحه را بر اساس مسئولیت و استفادهٔ مجدد تقسیم کنید: نمایش ردیف، فرم، جزئیات یا مالکیت دادهٔ مشترک. صفحه می‌تواند منطق داشته باشد؛ منطق قابل استفاده یا شلوغ‌کنندهٔ چیدمان را به Hook سفارشی منتقل کنید.' : 'Split a page by clear responsibilities and reuse: display rows, edit a form, show details, or own shared data. A page may contain logic; extract a custom Hook when logic becomes reusable or obscures the layout.'}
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
      topic={28}
      title={fa ? 'state محلی در برابر مشترک' : 'Local vs Shared State'}
      kicker={fa ? 'کجا نگه دارید؟' : 'Where does it live?'}
      lede={fa ? 'state را نزدیک مصرف‌کننده نگه دارید. وضعیت منو محلی است؛ selectedId از نزدیک‌ترین والد مشترک به اشتراک می‌رسد. Context برای مصرف‌کنندهٔ دور است، نه دلیل سراسری کردن همهٔ مقادیر.' : 'State should live as close as possible to the components that use it. Keep a menu flag local; share selectedId through the nearest common parent. Context is an option for distant consumers, not a reason to make every value global.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card"><small>{fa ? 'محلی' : 'local'}</small><strong>menuOpen</strong><small>{fa ? 'فقط در Header' : 'only in Header'}</small></div>
        <div className="rx-preview-card"><small>{fa ? 'مشترک' : 'shared'}</small><strong>selectedId</strong><small>{fa ? 'List + Detail' : 'List + Detail'}</small></div>
      </div>
    </Shell>
  )
}

export { StateAndIdentity as ReactSlide29 } from './reactOverview'

export function ReactSlide30() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [selected, setSelected] = useState(1)
  const student = STUDENTS.find((s) => s.id === selected)
  return (
    <Shell
      topic={30}
      title={fa ? 'تکلیف: فهرست + جزئیات' : 'Capstone: List + Detail'}
      kicker={fa ? 'پایان پردهٔ XII' : 'Act XII finale'}
      lede={fa ? 'یک selectedId در والد ذخیره و دانشجوی انتخابی را از فهرست اصلی پیدا کنید. فهرست انتخاب را با callback گزارش و جزئیات props را رندر کند. انتخاب با ماوس و صفحه‌کلید را بررسی کنید.' : 'Store one selectedId in the parent and derive the selected student from the source list. Let the list report selection through a callback and let the detail component render props. Test both mouse and keyboard selection.'}
      className="react-act--capstone"
    >
      <div className="rx-two">
        <ul className="rx-list interactive">
          {STUDENTS.map((s) => (
            <li key={s.id} className={selected === s.id ? 'is-active' : ''} onClick={() => setSelected(s.id)} onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                event.stopPropagation()
                setSelected(s.id)
              }
            }} role="button" tabIndex={0}>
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
