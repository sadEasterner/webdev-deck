import { useState } from 'react'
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
  { id: 1, name: 'Ada', city: 'Tehran' },
  { id: 2, name: 'Linus', city: 'Isfahan' },
  { id: 3, name: 'Grace', city: 'Tehran' },
]

export function ReactSlide11() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'map به JSX' : 'map to JSX'}
      kicker={fa ? 'پردهٔ XI · فهرست، شرط، فرم' : 'Act XI · lists, conditions, forms'}
      lede={fa ? 'آرایه را به عناصر تبدیل کنید. هر آیتم یک عنصر برمی‌گرداند.' : 'Turn an array into elements. Each item returns one element.'}
    >
      <div className="rx-two">
        <ul className="rx-list">
          {STUDENTS.map((s) => (
            <li key={s.id}><strong>{s.name}</strong><span>{s.city}</span></li>
          ))}
        </ul>
        <CodeBlock lang="jsx" code={`{students.map((student) => (\n  <li key={student.id}>\n    {student.name}\n  </li>\n))}`} />
      </div>
    </Shell>
  )
}

export function ReactSlide12() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  return (
    <Shell
      title={fa ? 'key هویت آیتم را نگه می‌دارد' : 'key Keeps Item Identity'}
      kicker={fa ? 'چرا index خطرناک است' : 'Why index is risky'}
      lede={fa ? 'key پایدار به React می‌گوید کدام آیتم جابه‌جا یا حذف شد.' : 'A stable key tells React which item moved or was removed.'}
    >
      <div className="rx-chips interactive">
        <button type="button" className={mode === 0 ? 'is-active' : ''} onClick={() => setMode(0)}>id ✓</button>
        <button type="button" className={mode === 1 ? 'is-active' : ''} onClick={() => setMode(1)}>index ✗</button>
      </div>
      <CodeBlock
        lang="jsx"
        code={
          mode === 0
            ? `{students.map((s) => (\n  <StudentRow key={s.id} student={s} />\n))}`
            : `// Risky when the list reorders or filters\n{students.map((s, i) => (\n  <StudentRow key={i} student={s} />\n))}`
        }
      />
      <p className="rx-note">{mode === 0 ? (fa ? 'id یکتای پایگاه‌داده بهترین key است.' : 'A unique database id is the best key.') : (fa ? 'با فیلتر، index هویت را اشتباه می‌گیرد.' : 'With filtering, index confuses identity.')}</p>
    </Shell>
  )
}

export function ReactSlide13() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [online, setOnline] = useState(true)
  return (
    <Shell
      title={fa ? 'رندر شرطی' : 'Conditional Render'}
      kicker={fa ? '&& و ternary' : '&& and ternary'}
      lede={fa ? 'فقط وقتی شرط درست است، UI را نشان دهید.' : 'Show UI only when a condition is true.'}
    >
      <label className="rx-toggle interactive">
        <input type="checkbox" checked={online} onChange={(e) => setOnline(e.target.checked)} />
        {fa ? 'آنلاین' : 'online'}
      </label>
      <div className="rx-two">
        <div className="rx-preview-card">
          {online ? <strong className="is-ok">{fa ? 'آنلاین' : 'Online'}</strong> : <strong className="is-dim">{fa ? 'آفلاین' : 'Offline'}</strong>}
          {online && <small>{fa ? 'آماده برای پیام' : 'Ready for messages'}</small>}
        </div>
        <CodeBlock lang="jsx" code={`{online && <Badge>Online</Badge>}\n{online ? <Chat /> : <OfflineNotice />}`} />
      </div>
    </Shell>
  )
}

export function ReactSlide14() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [items, setItems] = useState([])
  return (
    <Shell
      title={fa ? 'حالت خالی هم UI است' : 'Empty State Is Also UI'}
      kicker={fa ? 'فهرست بدون آیتم' : 'Lists with zero items'}
      lede={fa ? 'وقتی داده نیست، پیام مفید نشان دهید — نه صفحهٔ سفید.' : 'When there is no data, show a helpful message — not a blank screen.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card">
          {items.length === 0 ? (
            <em>{fa ? 'هنوز دانشجویی نیست' : 'No students yet'}</em>
          ) : (
            items.map((n) => <div key={n}>{n}</div>)
          )}
          <button type="button" onClick={() => setItems(['Ada'])}>{fa ? 'افزودن نمونه' : 'Add sample'}</button>
          <button type="button" onClick={() => setItems([])}>{fa ? 'خالی کردن' : 'Clear'}</button>
        </div>
        <CodeBlock lang="jsx" code={`{students.length === 0 ? (\n  <p>No students yet</p>\n) : (\n  <StudentList items={students} />\n)}`} />
      </div>
    </Shell>
  )
}

export function ReactSlide15() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [name, setName] = useState('Hosein')
  return (
    <Shell
      title={fa ? 'ورودی کنترل‌شده' : 'Controlled Inputs'}
      kicker={fa ? 'value + onChange' : 'value + onChange'}
      lede={fa ? 'React مالک مقدار input است. هر تایپ state را به‌روز می‌کند.' : 'React owns the input value. Every keystroke updates state.'}
    >
      <div className="rx-two">
        <label className="rx-field">
          name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <CodeBlock lang="jsx" code={`const [name, setName] = useState('');\n\n<input\n  value={name}\n  onChange={(e) => setName(e.target.value)}\n/>\n// live: "${name}"`} />
      </div>
    </Shell>
  )
}

export function ReactSlide16() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [agree, setAgree] = useState(false)
  return (
    <Shell
      title={fa ? 'چک‌باکس هم کنترل می‌شود' : 'Checkboxes Are Controlled Too'}
      kicker={fa ? 'checked + onChange' : 'checked + onChange'}
      lede={fa ? 'برای boolean از checked استفاده کنید، نه value.' : 'For booleans use checked, not value.'}
    >
      <label className="rx-toggle interactive">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        {fa ? 'قوانین را می‌پذیرم' : 'I agree to the rules'}
      </label>
      <CodeBlock lang="jsx" code={`<input\n  type="checkbox"\n  checked={agree}\n  onChange={(e) => setAgree(e.target.checked)}\n/>`} />
    </Shell>
  )
}

export function ReactSlide17() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [log, setLog] = useState([])
  const [name, setName] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setLog((items) => [`submitted: ${name}`, ...items].slice(0, 3))
    setName('')
  }
  return (
    <Shell
      title={fa ? 'ارسال بدون رفرش صفحه' : 'Submit Without Page Reload'}
      kicker={fa ? 'preventDefault' : 'preventDefault'}
      lede={fa ? 'در SPA، form نباید کل صفحه را دوباره بارگذاری کند.' : 'In an SPA, a form must not reload the whole page.'}
    >
      <form className="rx-form interactive" onSubmit={submit}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={fa ? 'نام' : 'name'} />
        <button type="submit">{fa ? 'ارسال' : 'Submit'}</button>
      </form>
      <div className="rx-log">{log.map((line) => <code key={line}>{line}</code>)}</div>
      <CodeBlock lang="jsx" code={`function onSubmit(e) {\n  e.preventDefault();\n  addStudent(name);\n}`} />
    </Shell>
  )
}

export function ReactSlide18() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [email, setEmail] = useState('')
  const error = email.length > 0 && !email.includes('@')
  return (
    <Shell
      title={fa ? 'اعتبارسنجی در UI' : 'Validation in the UI'}
      kicker={fa ? 'بازخورد فوری' : 'Immediate feedback'}
      lede={fa ? 'قبل از ارسال به سرور، خطا را در فرم نشان دهید.' : 'Show errors in the form before you talk to the server.'}
    >
      <label className="rx-field">
        email
        <input value={email} onChange={(e) => setEmail(e.target.value)} className={error ? 'is-bad' : ''} />
        {error && <small className="is-bad">{fa ? 'ایمیل معتبر نیست' : 'Enter a valid email'}</small>}
      </label>
      <CodeBlock lang="jsx" code={`const error = email && !email.includes('@');\n{error && <small>Enter a valid email</small>}`} />
    </Shell>
  )
}

export function ReactSlide19() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'الگوی فرم کامل' : 'Full Form Pattern'}
      kicker={fa ? 'جمع‌بندی' : 'Putting it together'}
      lede={fa ? 'state برای فیلدها، preventDefault، اعتبارسنجی، سپس به‌روزرسانی فهرست.' : 'State for fields, preventDefault, validate, then update the list.'}
    >
      <CodeBlock
        lang="jsx"
        code={`function AddStudent({ onAdd }) {\n  const [name, setName] = useState('');\n  const [city, setCity] = useState('');\n\n  function handleSubmit(e) {\n    e.preventDefault();\n    if (!name.trim()) return;\n    onAdd({ name, city });\n    setName('');\n    setCity('');\n  }\n\n  return (\n    <form onSubmit={handleSubmit}>\n      <input value={name} onChange={(e) => setName(e.target.value)} />\n      <input value={city} onChange={(e) => setCity(e.target.value)} />\n      <button type="submit">Add</button>\n    </form>\n  );\n}`}
      />
    </Shell>
  )
}

export function ReactSlide20() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [students, setStudents] = useState(STUDENTS)
  const [name, setName] = useState('')
  const [city, setCity] = useState('Tehran')
  const add = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setStudents((list) => [...list, { id: Date.now(), name: name.trim(), city }])
    setName('')
  }
  return (
    <Shell
      title={fa ? 'تکلیف: فرم افزودن دانشجو' : 'Capstone: Add-Student Form'}
      kicker={fa ? 'پایان پردهٔ XI' : 'Act XI finale'}
      lede={fa ? 'فرم کنترل‌شده بسازید که به فهرست محلی اضافه کند.' : 'Build a controlled form that appends to a local list.'}
      className="react-act--capstone"
    >
      <form className="rx-form interactive" onSubmit={add}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="name" />
        <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="city" />
        <button type="submit">{fa ? 'افزودن' : 'Add'}</button>
      </form>
      <ul className="rx-list">
        {students.map((s) => (
          <li key={s.id}><strong>{s.name}</strong><span>{s.city}</span></li>
        ))}
      </ul>
      <div className="rx-task">{fa ? 'تحویل: map + key + فرم کنترل‌شده + آرایهٔ غیرقابل تغییر.' : 'Deliver: map + key + controlled form + immutable array update.'}</div>
    </Shell>
  )
}
