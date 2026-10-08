import { useEffect, useState } from 'react'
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
      topic={31}
      title={fa ? 'رندر در برابر بعد از رندر' : 'Render vs After Render'}
      kicker={fa ? 'پردهٔ XIII · Effect و Fetch' : 'Act XIII · effects and fetch'}
      lede={fa ? 'رندر از props و state خروجی JSX را محاسبه می‌کند و باید خالص بماند. Effect پس از commit برای هماهنگی با سیستم بیرونی مانند تایمر یا شبکه اجرا می‌شود و معمولاً پس از paint است؛ محاسبهٔ سادهٔ داده به Effect نیاز ندارد.' : 'Rendering calculates JSX from props and state and must stay pure. Effects synchronize with external systems after commit, usually after paint. Interaction-triggered effects may run before paint; ordinary derived values do not need an Effect.'}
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
      topic={32}
      title={fa ? 'وابستگی‌های useEffect' : 'useEffect Dependencies'}
      kicker={fa ? 'آرایهٔ deps' : 'The deps array'}
      lede={fa ? 'آرایهٔ وابستگی مقادیر واکنشی استفاده‌شده در Effect را مشخص می‌کند؛ مقایسه با Object.is است. نبود آرایه یعنی هر commit و [] یعنی setup هنگام mount. Strict Mode توسعه setup و cleanup را هم بررسی می‌کند. وابستگی را برای پنهان کردن اجرای مجدد حذف نکنید.' : 'The dependency array lists reactive values used by the Effect; React compares them with Object.is. No array means every commit; [] means mount setup. Development Strict Mode also checks setup and cleanup. Do not omit dependencies to silence reruns.'}
    >
      <div className="rx-rules">
        <div><span>[]</span><strong>{fa ? 'پس از mount؛ setup و cleanup اضافه در Strict Mode توسعه' : 'after mount; extra setup/cleanup in development Strict Mode'}</strong></div>
        <div><span>[id]</span><strong>{fa ? 'پس از mount و وقتی id تغییر کند' : 'after mount and when id changes'}</strong></div>
        <div><span>{fa ? 'بدون deps' : 'no deps'}</span><strong>{fa ? 'پس از هر commit؛ معمولاً نیازمند بازنگری' : 'after every commit; often a design to reconsider'}</strong></div>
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
      topic={33}
      title={fa ? 'Cleanup اثر را تمیز می‌کند' : 'Cleanup Tears Down Effects'}
      kicker={fa ? 'return داخل Effect' : 'return inside Effect'}
      lede={fa ? 'Effect می‌تواند cleanup برگرداند که setup را خنثی کند. تایمر را پاک، همان listener را حذف یا اشتراک را پیش از setup بعدی و هنگام unmount قطع کنید. cleanup اجرای مجدد و Strict Mode را امن می‌کند.' : 'An Effect can return a cleanup function that undoes its setup. Clear timers, remove the same listener, or disconnect a subscription before the next setup and on unmount. Cleanup keeps remounts and Strict Mode checks safe.'}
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
      topic={34}
      title={fa ? 'در رندر fetch نکنید' : 'Don’t Fetch During Render'}
      kicker={fa ? 'عوارض جانبی بیرون از JSX' : 'Side effects outside JSX'}
      lede={fa ? 'رندر رابط را محاسبه می‌کند و ممکن است چند بار رخ دهد. برای هماهنگی داده کار بیرونی را در Effect و برای درخواست کاربر در هندلر شروع کنید. درخواست را مستقیم در بدنهٔ کامپوننت آغاز نکنید.' : 'Rendering calculates UI and can happen more than once. Start external work from an Effect when data must stay synchronized, or from an event handler when the user requests it. Never start a request directly in the component body.'}
    >
      <div className="rx-chips interactive">
        <span className="rx-badge is-bad">{fa ? 'در render' : 'in render'}</span>
        <span className="rx-badge is-ok">useEffect / onClick</span>
      </div>
      <CodeBlock
        lang="jsx"
        code={`// Avoid starting a request in the render body.\n// imports: useEffect and useState from 'react'\nuseEffect(() => {\n  let ignore = false;\n  fetch('/api/students/')\n    .then(r => {\n      if (!r.ok) throw new Error('HTTP ' + r.status);\n      return r.json();\n    })\n    .then(data => { if (!ignore) setStudents(data); })\n    .catch(() => { if (!ignore) setStatus('error'); });\n  return () => { ignore = true; };\n}, []);`}
      />
    </Shell>
  )
}

export function ReactSlide35() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [status, setStatus] = useState('loading')
  return (
    <Shell
      topic={35}
      title={fa ? 'loading · error · success' : 'loading · error · success'}
      kicker={fa ? 'سه حالت شبکه' : 'Three network states'}
      lede={fa ? 'وضعیت درخواست را صریح مدل کنید: loading، error، success و اغلب idle پیش از شروع. success ممکن است فهرست خالی داشته باشد. با دکمه‌ها هر رابط را ببینید؛ خطا باید قدم بعدی مثل تلاش مجدد داشته باشد.' : 'Model request status explicitly: loading, error, success, and often idle before starting. Success may contain an empty list. Use the buttons to inspect each UI; errors should offer a meaningful next action such as Retry.'}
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
      topic={36}
      title={fa ? 'پاسخ کهنه را نادیده بگیرید' : 'Ignore Stale Responses'}
      kicker={fa ? 'مسابقهٔ درخواست' : 'Request races'}
      lede={fa ? 'دو درخواست ممکن است خلاف ترتیب شروع تمام شوند. cleanup پاسخ قدیمی را نادیده می‌گیرد تا انتخاب جدید را بازنویسی نکند. این guard فقط تغییر state را نادیده می‌گیرد؛ AbortController می‌تواند درخواست را هم لغو کند.' : 'Two requests can finish in a different order than they started. Cleanup marks an old response as ignored so it cannot overwrite the latest selection. This guard ignores updates; AbortController can additionally cancel a request.'}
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
      topic={37}
      title={fa ? 'Effect در برابر event' : 'Effect vs Event Handler'}
      kicker={fa ? 'کجا کد بگذارید؟' : 'Where does the code go?'}
      lede={fa ? 'پیش از ابزار، محرک را انتخاب کنید. عمل مشخص کاربر در هندلر و هماهنگی هنگام نمایش کامپوننت در Effect است. هر عمل دکمه را با state اضافه به Effect تبدیل نکنید.' : 'Choose the trigger before choosing the tool. A specific user action belongs in an event handler; synchronization while a component is displayed belongs in an Effect. Do not turn every button action into an Effect driven by extra state.'}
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
      topic={38}
      title={fa ? 'کی از Effect استفاده نکنید' : 'When Not to Use Effect'}
      kicker={fa ? 'اثر کمتر = باگ کمتر' : 'Fewer effects = fewer bugs'}
      lede={fa ? 'مقدار مشتق را مستقیم هنگام رندر و عمل کاربر را در محل رخداد مدیریت کنید. Effect برای هماهنگی بیرونی است، نه همگام کردن state تکراری. حذف Effect اضافی از رندر و رابط میانی کهنه جلوگیری می‌کند.' : 'Calculate derived values directly during render and handle user actions where they occur. Effects are for external synchronization, not keeping duplicate state in sync. Removing an unnecessary Effect avoids extra renders and stale intermediate UI.'}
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
      topic={39}
      title={fa ? 'الگوی fetch استاندارد' : 'Standard Fetch Pattern'}
      kicker={fa ? 'جمع‌بندی' : 'Putting it together'}
      lede={fa ? 'درخواست کامل response.ok را بررسی، داده را parse، خطای شبکه یا HTTP را مدیریت و پس از cleanup از تغییر کهنه جلوگیری می‌کند. fetch برای 404 یا 500 خودکار reject نمی‌شود؛ رابط loading، error، empty و success بسازید.' : 'A complete request checks response.ok, parses the expected data, handles network or HTTP failures, and prevents stale updates after cleanup. fetch does not reject automatically for HTTP 404 or 500; build loading, error, empty, and success UI.'}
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
      topic={40}
      title={fa ? 'تکلیف: GET جعلی دانشجویان' : 'Capstone: Fake GET /students'}
      kicker={fa ? 'پایان پردهٔ XIII' : 'Act XIII finale'}
      lede={fa ? 'درخواست آغازشده توسط کاربر را شبیه‌سازی و نتیجه را با map و key پایدار رندر کنید. loading و success را ببینید؛ پیش از API واقعی تمرین را با خطا، نتیجهٔ خالی، تلاش مجدد و cleanup تکمیل کنید.' : 'Simulate a request triggered by the user, then render its result using map and stable keys. Observe loading and success here; extend the exercise with error, empty results, retry, and cleanup before connecting to a real API.'}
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
