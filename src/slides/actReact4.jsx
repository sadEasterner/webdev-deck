import { useEffect, useState } from 'react'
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

const FAKE = [
  { id: 1, name: 'Ada', city: 'Tehran' },
  { id: 2, name: 'Linus', city: 'Isfahan' },
  { id: 3, name: 'Grace', city: 'Tehran' },
]

export function ReactSlide31() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1200)
    return () => clearInterval(id)
  }, [])
  return (
    <Shell
      title={fa ? 'رندر در برابر بعد از رندر' : 'Render vs After Render'}
      kicker={fa ? 'پردهٔ XIII · Effect و Fetch' : 'Act XIII · effects and fetch'}
      lede={fa ? 'کامپوننت JSX برمی‌گرداند. Effect بعد از اینکه مرورگر نقاشی کرد اجرا می‌شود.' : 'The component returns JSX. Effects run after the browser paints.'}
    >
      <div className="rx-loop">
        <span className={tick % 3 === 0 ? 'is-on' : ''}>1 · render</span><i>→</i>
        <span className={tick % 3 === 1 ? 'is-on' : ''}>2 · paint</span><i>→</i>
        <span className={tick % 3 === 2 ? 'is-on' : ''}>3 · useEffect</span>
      </div>
      <CodeBlock lang="jsx" code={`useEffect(() => {\n  document.title = \`Likes: \${likes}\`;\n}, [likes]);`} />
    </Shell>
  )
}

export function ReactSlide32() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'وابستگی‌های useEffect' : 'useEffect Dependencies'}
      kicker={fa ? 'آرایهٔ deps' : 'The deps array'}
      lede={fa ? 'Effect وقتی مقادیر داخل [] عوض شوند دوباره اجرا می‌شود.' : 'The effect re-runs when values inside [] change.'}
    >
      <div className="rx-rules">
        <div><span>[]</span><strong>{fa ? 'یک‌بار بعد از mount' : 'once after mount'}</strong></div>
        <div><span>[id]</span><strong>{fa ? 'هر بار که id عوض شود' : 'whenever id changes'}</strong></div>
        <div><span>{'{ }'}</span><strong>{fa ? 'هر رندر — معمولاً اشتباه' : 'every render — usually wrong'}</strong></div>
      </div>
      <CodeBlock lang="jsx" code={`useEffect(() => {\n  loadStudent(id);\n}, [id]);`} />
    </Shell>
  )
}

export function ReactSlide33() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Cleanup اثر را تمیز می‌کند' : 'Cleanup Tears Down Effects'}
      kicker={fa ? 'return داخل Effect' : 'return inside Effect'}
      lede={fa ? 'تایمر، listener و اشتراک را در cleanup لغو کنید.' : 'Cancel timers, listeners, and subscriptions in cleanup.'}
    >
      <CodeBlock
        lang="jsx"
        code={`useEffect(() => {\n  const id = setInterval(tick, 1000);\n  return () => clearInterval(id);\n}, []);`}
      />
      <p className="rx-note">{fa ? 'وقتی کامپوننت unmount شود یا deps عوض شوند، cleanup اجرا می‌شود.' : 'Cleanup runs on unmount or before the effect re-runs.'}</p>
    </Shell>
  )
}

export function ReactSlide34() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'در رندر fetch نکنید' : 'Don’t Fetch During Render'}
      kicker={fa ? 'عوارض جانبی بیرون از JSX' : 'Side effects outside JSX'}
      lede={fa ? 'بدنهٔ کامپوننت باید خالص باشد. شبکه را در Effect یا event بگذارید.' : 'The component body should be pure. Put network work in an Effect or event.'}
    >
      <div className="rx-chips interactive">
        <span className="rx-badge is-bad">{fa ? 'در render' : 'in render'}</span>
        <span className="rx-badge is-ok">useEffect / onClick</span>
      </div>
      <CodeBlock
        lang="jsx"
        code={`// ❌ fetch('/api') during render\n\n// ✅\nuseEffect(() => {\n  fetch('/api/students').then(...);\n}, []);`}
      />
    </Shell>
  )
}

export function ReactSlide35() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [status, setStatus] = useState('loading')
  useEffect(() => {
    setStatus('loading')
    const t = setTimeout(() => setStatus('success'), 1000)
    return () => clearTimeout(t)
  }, [])
  return (
    <Shell
      title={fa ? 'loading · error · success' : 'loading · error · success'}
      kicker={fa ? 'سه حالت شبکه' : 'Three network states'}
      lede={fa ? 'هر درخواست حداقل سه UI دارد: منتظر، خطا، داده.' : 'Every request needs at least three UIs: waiting, failed, ready.'}
    >
      <div className="rx-chips interactive">
        {['loading', 'error', 'success'].map((s) => (
          <button type="button" key={s} className={status === s ? 'is-active' : ''} onClick={() => setStatus(s)}>{s}</button>
        ))}
      </div>
      <div className={`rx-preview-card is-${status}`}>
        {status === 'loading' && (fa ? 'در حال بارگذاری…' : 'Loading…')}
        {status === 'error' && (fa ? 'خطا — دوباره تلاش کنید' : 'Error — try again')}
        {status === 'success' && (fa ? '۳ دانشجو آماده' : '3 students ready')}
      </div>
    </Shell>
  )
}

export function ReactSlide36() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'پاسخ کهنه را نادیده بگیرید' : 'Ignore Stale Responses'}
      kicker={fa ? 'مسابقهٔ درخواست' : 'Request races'}
      lede={fa ? 'اگر id سریع عوض شود، پاسخ قدیمی نباید UI جدید را خراب کند.' : 'If id changes quickly, an old response must not overwrite the new UI.'}
    >
      <CodeBlock
        lang="jsx"
        code={`useEffect(() => {\n  let cancelled = false;\n  fetch(\`/api/students/\${id}\`)\n    .then((r) => r.json())\n    .then((data) => {\n      if (!cancelled) setStudent(data);\n    });\n  return () => { cancelled = true; };\n}, [id]);`}
      />
    </Shell>
  )
}

export function ReactSlide37() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Effect در برابر event' : 'Effect vs Event Handler'}
      kicker={fa ? 'کجا کد بگذارید؟' : 'Where does the code go?'}
      lede={fa ? 'کلیک کاربر → handler. همگام‌سازی با سیستم بیرونی → Effect.' : 'User click → handler. Sync with an external system → Effect.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card"><small>onClick</small><strong>{fa ? 'ارسال فرم' : 'Submit form'}</strong></div>
        <div className="rx-preview-card"><small>useEffect</small><strong>{fa ? 'بارگذاری با تغییر id' : 'Load when id changes'}</strong></div>
      </div>
    </Shell>
  )
}

export function ReactSlide38() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'کی از Effect استفاده نکنید' : 'When Not to Use Effect'}
      kicker={fa ? 'اثر کمتر = باگ کمتر' : 'Fewer effects = fewer bugs'}
      lede={fa ? 'برای تبدیل داده هنگام رندر، Effect لازم نیست.' : 'You do not need an Effect to transform data during render.'}
    >
      <CodeBlock
        lang="jsx"
        code={`// ❌ sync state with Effect\nuseEffect(() => {\n  setFullName(first + ' ' + last);\n}, [first, last]);\n\n// ✅ derive during render\nconst fullName = first + ' ' + last;`}
      />
    </Shell>
  )
}

export function ReactSlide39() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'الگوی fetch استاندارد' : 'Standard Fetch Pattern'}
      kicker={fa ? 'جمع‌بندی' : 'Putting it together'}
      lede={fa ? 'loading را روشن کنید، داده را بگیرید، error را بگیرید، در نهایت خاموش کنید.' : 'Turn loading on, fetch, catch errors, then settle.'}
    >
      <CodeBlock
        lang="jsx"
        code={`useEffect(() => {\n  let cancelled = false;\n  setStatus('loading');\n  fetch('/api/students')\n    .then((r) => {\n      if (!r.ok) throw new Error('HTTP ' + r.status);\n      return r.json();\n    })\n    .then((data) => { if (!cancelled) { setStudents(data); setStatus('success'); } })\n    .catch((err) => { if (!cancelled) setStatus('error'); });\n  return () => { cancelled = true; };\n}, []);`}
      />
    </Shell>
  )
}

export function ReactSlide40() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [status, setStatus] = useState('idle')
  const [students, setStudents] = useState([])
  const load = () => {
    setStatus('loading')
    setTimeout(() => {
      setStudents(FAKE)
      setStatus('success')
    }, 800)
  }
  return (
    <Shell
      title={fa ? 'تکلیف: GET جعلی دانشجویان' : 'Capstone: Fake GET /students'}
      kicker={fa ? 'پایان پردهٔ XIII' : 'Act XIII finale'}
      lede={fa ? 'با یک تأخیر مصنوعی، فهرست را از «API» بارگذاری کنید.' : 'Load the list from a fake API with an artificial delay.'}
      className="react-act--capstone"
    >
      <button type="button" className="rx-like interactive" onClick={load} disabled={status === 'loading'}>
        {status === 'loading' ? (fa ? 'بارگذاری…' : 'Loading…') : (fa ? 'بارگذاری دانشجویان' : 'Load students')}
      </button>
      <ul className="rx-list">
        {students.map((s) => (
          <li key={s.id}><strong>{s.name}</strong><span>{s.city}</span></li>
        ))}
      </ul>
      <div className="rx-task">{fa ? 'تحویل: وضعیت loading/success و لیست بعد از fetch جعلی.' : 'Deliver: loading/success states and a list after fake fetch.'}</div>
    </Shell>
  )
}
