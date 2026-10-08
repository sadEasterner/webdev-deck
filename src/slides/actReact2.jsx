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
  { id: 1, name: 'Ada', city: 'Tehran' },
  { id: 2, name: 'Linus', city: 'Isfahan' },
  { id: 3, name: 'Grace', city: 'Tehran' },
]

// The map and key experiments share one lesson; the next slide is a rulebook.
export { default as ReactSlide11 } from './reactMap'
export { ListAndFormRules as ReactSlide12 } from './reactRules'

export function ReactSlide13() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [online, setOnline] = useState(true)
  return (
    <Shell
      topic={13}
      title={fa ? 'رندر شرطی' : 'Conditional Render'}
      kicker={fa ? '&& و ternary' : '&& and ternary'}
      lede={fa ? 'رندر شرطی بر اساس دادهٔ فعلی رابط را انتخاب می‌کند. برای دو حالت ternary، محتوای اختیاری && و کل صفحه return زودهنگام استفاده کنید؛ JSX برخلاف if قالب Django از JavaScript استفاده می‌کند.' : 'Conditional rendering chooses which UI to show from current data. Use a ternary for two alternatives, && for optional content, or an early return for a whole screen; JSX uses JavaScript, unlike Django template if tags.'}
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
      topic={14}
      title={fa ? 'حالت خالی هم UI است' : 'Empty State Is Also UI'}
      kicker={fa ? 'فهرست بدون آیتم' : 'Lists with zero items'}
      lede={fa ? 'حالت خالی علت نبود محتوا و قدم بعدی کاربر را توضیح می‌دهد. نبود داده، نبود نتیجهٔ جست‌وجو، loading و خطا را جدا کنید؛ آرایهٔ خالی خطا نیست.' : 'An empty state explains why a list has no content and what the user can do next. Distinguish no data, no search matches, loading, and failure; an empty array is not an error.'}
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
      topic={15}
      title={fa ? 'ورودی کنترل‌شده' : 'Controlled Inputs'}
      kicker={fa ? 'value + onChange' : 'value + onChange'}
      lede={fa ? 'ورودی کنترل‌شده مقدار را از state می‌گیرد. onChange رویداد مرورگر را می‌خواند و با هر ویرایش state را تغییر می‌دهد. متن را با رشتهٔ خالی آغاز و value را همراه updater استفاده کنید.' : 'A controlled input takes its value from React state. onChange reads the browser event and updates that state on each edit. Initialize text with an empty string and pair value with an updater.'}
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
      topic={16}
      title={fa ? 'چک‌باکس هم کنترل می‌شود' : 'Checkboxes Are Controlled Too'}
      kicker={fa ? 'checked + onChange' : 'checked + onChange'}
      lede={fa ? 'در checkbox کنترل‌شده، checked مقدار boolean است و onChange مقدار event.target.checked را می‌خواند. ویژگی value مقدار ارسالی فیلد است، نه وضعیت تیک.' : 'For a controlled checkbox, checked represents a boolean and onChange reads event.target.checked. The value attribute is the submitted field value, not the checked state.'}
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
      topic={17}
      title={fa ? 'ارسال بدون رفرش صفحه' : 'Submit Without Page Reload'}
      kicker={fa ? 'preventDefault' : 'preventDefault'}
      lede={fa ? 'ارسال را روی فرم مدیریت کنید تا کلیک Submit و Enter یک مسیر داشته باشند. preventDefault ناوبری پیش‌فرض را متوقف می‌کند؛ اعتبارسنجی و عمل موردنظر را انجام دهید و در زمان مناسب ورودی را پاک کنید.' : 'Handle submission on the form so clicking Submit and pressing Enter follow the same path. preventDefault stops native page navigation; validate, perform the intended action, and clear input only when appropriate.'}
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
      topic={18}
      title={fa ? 'اعتبارسنجی در UI' : 'Validation in the UI'}
      kicker={fa ? 'بازخورد فوری' : 'Immediate feedback'}
      lede={fa ? 'اعتبارسنجی کلاینت بازخورد سریع می‌دهد؛ سرور هم باید دوباره بررسی کند. بررسی @ فقط مثال آموزشی است، نه اعتبارسنجی کامل ایمیل. خطا را کنار ورودی برچسب‌دار توضیح دهید و مقدار را نگه دارید.' : 'Client validation gives immediate feedback, but the server must validate again. This @ check is only a teaching example, not complete email validation. Explain errors next to a labeled input and keep the entered value.'}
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
      topic={19}
      title={fa ? 'الگوی فرم کامل' : 'Full Form Pattern'}
      kicker={fa ? 'جمع‌بندی' : 'Putting it together'}
      lede={fa ? 'کامپوننت فرم مالک state ورودی است و نتیجهٔ معتبر را با onAdd گزارش می‌دهد. والد مالک فهرست است. تغییر ورودی، اعتبارسنجی، ارسال و تغییر فهرست مسئولیت‌های روشن و جدا دارند.' : 'A form component owns its input state and reports a valid result through onAdd. The parent owns the list. Keep input updates, validation, submission, and list changes as clear separate responsibilities.'}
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
      topic={20}
      title={fa ? 'تکلیف: فرم افزودن دانشجو' : 'Capstone: Add-Student Form'}
      kicker={fa ? 'پایان پردهٔ XI' : 'Act XI finale'}
      lede={fa ? 'ورودی کنترل‌شده، اعتبارسنجی، تغییرناپذیری آرایه، map و key پایدار را ترکیب کنید. دانشجو را بدون رفرش اضافه و فوراً نمایش دهید؛ بعداً همین رابط می‌تواند به Django ارسال کند.' : 'Combine controlled inputs, validation, an immutable array update, map, and stable keys. Add a student without reloading and show the new record immediately; later the same UI can submit to Django.'}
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
