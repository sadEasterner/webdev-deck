import { useEffect, useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

function Shell({ title, kicker, lede, children, className = '' }) {
  return (
    <div className={`slide advanced-slide js-front ${className}`}>
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  )
}

/* 1 — JSON */
export function JsFrontSlide1() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [input, setInput] = useState('{ "name": "Hosein", "role": "dev" }')
  const [mode, setMode] = useState('parse')
  const [result, setResult] = useState(fa ? 'آماده' : 'Ready')

  const run = () => {
    try {
      if (mode === 'parse') {
        const obj = JSON.parse(input)
        setResult(`${fa ? 'آبجکت' : 'object'}: name=${obj.name}`)
      } else {
        setResult(JSON.stringify({ name: 'Hosein', online: true }))
      }
    } catch (e) {
      setResult(`${fa ? 'خطا' : 'Error'}: ${e.message}`)
    }
  }

  return (
    <Shell
      title={fa ? 'JSON قرارداد داده است' : 'JSON Is the Contract'}
      kicker={fa ? 'پردهٔ VIII · جاوااسکریپت برای مهندس فرانت‌اند' : 'Act VIII · JavaScript for frontend engineers'}
      lede={fa ? 'APIها JSON می‌فرستند. parse آن را به آبجکت، stringify به متن تبدیل می‌کند.' : 'APIs send JSON. parse turns it into an object; stringify turns an object into text.'}
    >
      <div className="js-chip-row interactive">
        <button type="button" className={`js-chip ${mode === 'parse' ? 'is-active' : ''}`} onClick={() => setMode('parse')}>JSON.parse</button>
        <button type="button" className={`js-chip ${mode === 'stringify' ? 'is-active' : ''}`} onClick={() => setMode('stringify')}>JSON.stringify</button>
      </div>
      <div className="debug-lab interactive">
        <div className="debug-editor">
          <div><span>payload.json</span><i>●</i></div>
          <textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck="false" />
          <button type="button" onClick={run}>{fa ? 'اجرا' : 'Run'}</button>
        </div>
        <div className="debug-console"><div>Console</div><span>›</span><code>{result}</code></div>
      </div>
      <CodeBlock lang="js" code={mode === 'parse' ? `const user = JSON.parse(text);\nconsole.log(user.name);` : `const text = JSON.stringify({ name: "Hosein", online: true });`} />
    </Shell>
  )
}

/* 2 — fetch / async await */
export function JsFrontSlide2() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [stage, setStage] = useState('idle')
  const [run, setRun] = useState(0)
  const labels = {
    idle: fa ? 'آماده' : 'Ready',
    pending: fa ? 'Promise در انتظار…' : 'Promise pending…',
    response: fa ? 'پاسخ رسید' : 'Response received',
    fulfilled: fa ? 'Promise انجام شد ✓' : 'Promise fulfilled ✓',
  }

  useEffect(() => {
    if (!run) return undefined
    setStage('pending')
    const a = setTimeout(() => setStage('response'), 900)
    const b = setTimeout(() => setStage('fulfilled'), 1800)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [run])

  return (
    <Shell
      title={fa ? 'fetch و async/await' : 'fetch and async/await'}
      kicker={fa ? 'درخواست شبکه بدون قفل کردن صفحه' : 'Network without freezing the page'}
      lede={fa ? 'درخواست را اجرا کنید. رابط پاسخ‌گو می‌ماند تا داده برگردد.' : 'Run the request. The interface stays responsive while data travels.'}
    >
      <div className="async-scene">
        <div className="async-stack"><strong>{fa ? 'پشته' : 'Call stack'}</strong><span>renderPage()</span><span className={stage === 'pending' ? 'is-active' : ''}>fetchUsers()</span></div>
        <div className="async-lane">
          <div className={`async-packet async-packet--${stage}`}>GET /users</div>
          <div className="async-server">☁️<strong>API</strong></div>
          <div className={`async-status is-${stage}`}><i />{labels[stage]}</div>
        </div>
        <div className="async-result">
          {stage === 'fulfilled' ? <><span>HS</span><div><strong>Hosein</strong><small>Web Developer</small></div></> : <div className="async-skeleton"><i /><i /></div>}
        </div>
      </div>
      <button type="button" className="async-run interactive" onClick={() => setRun((v) => v + 1)}>
        {stage === 'pending' || stage === 'response' ? (fa ? 'در حال بارگذاری…' : 'Loading…') : (fa ? 'اجرای درخواست' : 'Run async request')}
      </button>
      <CodeBlock lang="js" code={`async function loadUsers() {
  const response = await fetch('/users');
  const users = await response.json();
  render(users);
}`} />
    </Shell>
  )
}

/* 3 — Promise.all */
export function JsFrontSlide3() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [run, setRun] = useState(0)
  const [states, setStates] = useState(['idle', 'idle', 'idle'])

  useEffect(() => {
    if (!run) return undefined
    setStates(['pending', 'pending', 'pending'])
    const timers = [700, 1200, 950].map((delay, index) =>
      setTimeout(() => setStates((value) => value.map((state, i) => (i === index ? 'done' : state))), delay)
    )
    return () => timers.forEach(clearTimeout)
  }, [run])

  const complete = states.every((state) => state === 'done')

  return (
    <Shell
      title={fa ? 'درخواست‌ها را با هم اجرا کنید' : 'Run Requests Together'}
      kicker={fa ? 'ترکیب Promise' : 'Promise composition'}
      lede={fa ? 'درخواست‌های مستقل می‌توانند هم‌زمان اجرا شوند. Promise.all وقتی همه آماده‌اند resolve می‌شود.' : 'Independent requests can run together. Promise.all resolves when every result is ready.'}
    >
      <div className="promise-dashboard interactive">
        <div className="promise-row">
          {['/user', '/posts', '/stats'].map((name, index) => (
            <div className={`is-${states[index]}`} key={name}>
              <code>{name}</code><i />
              <strong>{states[index] === 'done' ? (fa ? 'انجام شد' : 'fulfilled') : states[index] === 'pending' ? (fa ? 'در انتظار…' : 'pending…') : (fa ? 'شروع نشده' : 'not started')}</strong>
            </div>
          ))}
        </div>
        <div className="promise-join">
          <span>Promise.all()</span><i>↓</i>
          <strong className={complete ? 'is-complete' : ''}>{complete ? (fa ? 'همه آماده‌اند ✓' : 'All results ready ✓') : (fa ? 'منتظر همه' : 'Waiting for every promise')}</strong>
        </div>
        <button type="button" onClick={() => setRun((v) => v + 1)}>{fa ? 'اجرای هم‌زمان' : 'Run requests in parallel'}</button>
      </div>
      <CodeBlock lang="js" code={`const [user, posts, stats] = await Promise.all([
  fetch('/user'), fetch('/posts'), fetch('/stats')
]);`} />
    </Shell>
  )
}

/* 4 — Errors as UI */
export function JsFrontSlide4() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [scenario, setScenario] = useState('ok')
  const outcomes = {
    ok: { ui: fa ? 'پروفایل بارگذاری شد' : 'Profile loaded', tone: 'ok', code: `try {\n  const res = await fetch('/me');\n  if (!res.ok) throw new Error('HTTP ' + res.status);\n  return await res.json();\n} catch (err) {\n  showError(err.message);\n}` },
    http: { ui: fa ? 'خطا: HTTP 500 — دوباره تلاش کنید' : 'Error: HTTP 500 — try again', tone: 'alert', code: `if (!res.ok) throw new Error('HTTP ' + res.status);` },
    network: { ui: fa ? 'آفلاین — اتصال را بررسی کنید' : 'Offline — check your connection', tone: 'alert', code: `} catch (err) {\n  showError(err.message); // TypeError: Failed to fetch\n}` },
  }
  const current = outcomes[scenario]

  return (
    <Shell
      title={fa ? 'خطا بخشی از رابط است' : 'Errors Are Part of the UI'}
      kicker={fa ? 'try/catch و شکست شبکه' : 'try/catch and failed fetch'}
      lede={fa ? 'شکست را پنهان نکنید — آن را به وضعیت قابل فهم برای کاربر تبدیل کنید.' : 'Do not hide failure — turn it into a clear UI state for the user.'}
    >
      <div className="js-chip-row interactive">
        <button type="button" className={`js-chip ${scenario === 'ok' ? 'is-active' : ''}`} onClick={() => setScenario('ok')}>{fa ? 'موفق' : 'Success'}</button>
        <button type="button" className={`js-chip ${scenario === 'http' ? 'is-active' : ''}`} onClick={() => setScenario('http')}>HTTP 500</button>
        <button type="button" className={`js-chip ${scenario === 'network' ? 'is-active' : ''}`} onClick={() => setScenario('network')}>{fa ? 'شبکه' : 'Network'}</button>
      </div>
      <div className={`error-ui is-${current.tone}`}>{current.ui}</div>
      <CodeBlock lang="js" code={current.code} />
    </Shell>
  )
}

/* 5 — Data pipelines */
export function JsFrontSlide5() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const source = [
    { name: 'Ada', score: 92 },
    { name: 'Linus', score: 67 },
    { name: 'Grace', score: 88 },
    { name: 'Brendan', score: 74 },
  ]
  const [stage, setStage] = useState(0)
  const filtered = stage >= 1 ? source.filter((item) => item.score >= 75) : source
  const sorted = stage >= 2 ? [...filtered].sort((a, b) => b.score - a.score) : filtered
  const output = stage >= 3 ? sorted.map((item) => `${item.name}: ${item.score}%`) : sorted

  return (
    <Shell
      title={fa ? 'داده را در خط لوله تبدیل کنید' : 'Transform Data in Pipelines'}
      kicker={fa ? 'filter · sort · map' : 'filter · sort · map'}
      lede={fa ? 'نتیجهٔ پیچیده را از تبدیل‌های کوچک و قابل پیش‌بینی بسازید.' : 'Build complex results from small, predictable transformations.'}
    >
      <div className="pipeline-lab interactive">
        <div className="pipeline-stages">
          {[fa ? 'دادهٔ خام' : 'raw data', '.filter()', '.sort()', '.map()'].map((label, index) => (
            <button type="button" className={stage === index ? 'is-active' : stage > index ? 'is-done' : ''} onClick={() => setStage(index)} key={label}>
              <span>0{index + 1}</span><code>{label}</code>
            </button>
          ))}
        </div>
        <div className="pipeline-data">
          {output.map((item) =>
            typeof item === 'string' ? (
              <div key={item}><strong>{item}</strong></div>
            ) : (
              <div key={item.name}><strong>{item.name}</strong><span>{item.score}</span></div>
            )
          )}
        </div>
      </div>
      <CodeBlock lang="js" code={`const leaderboard = users
  .filter(user => user.score >= 75)
  .sort((a, b) => b.score - a.score)
  .map(user => \`\${user.name}: \${user.score}%\`);`} />
    </Shell>
  )
}

/* 6 — Immutability */
export function JsFrontSlide6() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState('copy')
  const [version, setVersion] = useState(1)

  return (
    <Shell
      title={fa ? 'کپی کنید، تغییر مستقیم ندهید' : 'Copy Instead of Mutate'}
      kicker={fa ? 'چرا فریم‌ورک‌ها تغییر را می‌فهمند' : 'Why frameworks detect change'}
      lede={fa ? 'تغییر مستقیم یک آبجکت را با ساخت نسخه‌ای تازه مقایسه کنید.' : 'Compare mutating one object with creating a new version that preserves the old state.'}
    >
      <div className="immutable-grid interactive">
        <div className="immutable-controls">
          <button type="button" className={mode === 'mutate' ? 'is-active danger' : ''} onClick={() => setMode('mutate')}>{fa ? 'تغییر مستقیم' : 'Mutate object'}</button>
          <button type="button" className={mode === 'copy' ? 'is-active' : ''} onClick={() => setMode('copy')}>{fa ? 'ساخت کپی' : 'Create copy'}</button>
        </div>
        <div className="reference-scene">
          <div><small>state</small><code>0xA1</code><span>version: {version}</span></div>
          <i className={mode === 'copy' ? 'is-broken' : ''}>→</i>
          <div className={mode === 'copy' ? 'is-new' : ''}>
            <small>{mode === 'copy' ? 'nextState' : 'same object'}</small>
            <code>{mode === 'copy' ? '0xB2' : '0xA1'}</code>
            <span>version: {version + 1}</span>
          </div>
        </div>
        <button type="button" className="immutable-run" onClick={() => setVersion((v) => v + 1)}>{fa ? 'اجرای تغییر' : 'Apply update'}</button>
      </div>
      <div className="immutable-code">
        <CodeBlock
          lang="js"
          code={
            mode === 'copy'
              ? `const nextState = {\n  ...state,\n  user: { ...state.user, online: true }\n};`
              : `// Mutates the existing object\nstate.user.online = true;\nstate.version += 1;`
          }
        />
        <div>
          <strong>{mode === 'copy' ? (fa ? 'تغییر قابل پیش‌بینی' : 'Predictable update') : (fa ? 'مرجع مشترک تغییر کرد' : 'Shared reference changed')}</strong>
          <p>{mode === 'copy' ? (fa ? 'مرجع تازه تشخیص تغییر، undo و دیباگ را قابل اعتماد می‌کند.' : 'A new reference makes change detection, undo, and debugging reliable.') : (fa ? 'همهٔ مصرف‌کننده‌های مرجع قدیمی تغییر ناخواسته را می‌بینند.' : 'Every consumer of the old reference sees an unexpected change.')}</p>
        </div>
      </div>
    </Shell>
  )
}

/* 7 — Modules */
export function JsFrontSlide7() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const modules = [
    { id: 'api', name: 'api.js', exp: 'fetchUser' },
    { id: 'state', name: 'store.js', exp: 'getState, dispatch' },
    { id: 'ui', name: 'Profile.js', exp: 'renderProfile' },
  ]
  const [active, setActive] = useState('state')
  const selected = modules.find((item) => item.id === active)

  return (
    <Shell
      title={fa ? 'ماژول‌ها مرز می‌سازند' : 'Modules Create Boundaries'}
      kicker={fa ? 'معماری در سطح فایل' : 'Architecture at file level'}
      lede={fa ? 'سیستم را بر اساس مسئولیت تقسیم کنید و API عمومی کوچکی export کنید.' : 'Split by responsibility, export a small public API, and compose at the entry point.'}
    >
      <div className="module-map interactive">
        <div className="module-files">
          {modules.map((item) => (
            <button type="button" className={active === item.id ? 'is-active' : ''} onClick={() => setActive(item.id)} key={item.id}>
              <span>JS</span><strong>{item.name}</strong><small>export {item.exp}</small>
            </button>
          ))}
        </div>
        <div className="module-links"><span>import</span><i>→</i><span>compose</span><i>→</i><span>app.js</span></div>
        <div className="module-inspector">
          <small>{fa ? 'ماژول انتخاب‌شده' : 'Selected module'}</small>
          <strong>{selected.name}</strong>
          <CodeBlock lang="js" code={`// ${selected.name}\nexport function ${selected.exp.split(',')[0]}() {\n  // one focused responsibility\n}`} />
        </div>
      </div>
      <div className="js-method-row">
        <span><code>export</code>{fa ? ' API عمومی را نمایان می‌کند' : ' exposes a public API'}</span>
        <span><code>import</code>{fa ? ' وابستگی را اعلام می‌کند' : ' declares a dependency'}</span>
        <span><code>module</code>{fa ? ' مالک یک مسئولیت است' : ' owns one responsibility'}</span>
      </div>
    </Shell>
  )
}

/* 8 — Toolchain */
export function JsFrontSlide8() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [step, setStep] = useState(1)
  const steps = [
    { id: 'src', label: 'src/', body: fa ? 'بسیاری از فایل‌های ماژول' : 'Many module files' },
    { id: 'npm', label: 'npm', body: fa ? 'وابستگی‌ها از package.json' : 'Dependencies from package.json' },
    { id: 'vite', label: 'Vite', body: fa ? 'باندلر — تبدیل و بسته‌بندی' : 'Bundler — transform & pack' },
    { id: 'dist', label: 'dist/', body: fa ? 'چند فایل برای مرورگر' : 'Few files for the browser' },
  ]

  return (
    <Shell
      title={fa ? 'ابزارهای فرانت‌اند' : 'The Frontend Toolchain'}
      kicker={fa ? 'package.json · npm · Vite' : 'package.json · npm · Vite'}
      lede={fa ? 'بسیاری از فایل‌ها وارد می‌شوند؛ باندلر خروجی آمادهٔ مرورگر می‌سازد.' : 'Many source files go in; a bundler produces browser-ready output.'}
    >
      <div className="toolchain-flow interactive">
        {steps.map((item, index) => (
          <button
            type="button"
            key={item.id}
            className={`toolchain-node ${step === index ? 'is-active' : step > index ? 'is-done' : ''}`}
            onClick={() => setStep(index)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <strong>{item.label}</strong>
            <small>{item.body}</small>
            {index < steps.length - 1 && <i>{fa ? '←' : '→'}</i>}
          </button>
        ))}
      </div>
      <CodeBlock
        lang="js"
        label="package.json (concept)"
        code={`{
  "name": "profile-app",
  "scripts": { "dev": "vite", "build": "vite build" },
  "dependencies": { /* libraries */ }
}`}
      />
      <p className="script-timeline__note">
        {fa
          ? 'مفهومی است — نیازی به نصب الان نیست. Vite فایل‌ها را برای توسعه سریع و بیلد تولید آماده می‌کند.'
          : 'Conceptual only — no install now. Vite serves files for fast development and packs them for production.'}
      </p>
    </Shell>
  )
}

/* 9 — Classes / prototypes */
export function JsFrontSlide9() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const chain = [
    { name: 'profile', body: "name: 'Hosein'" },
    { name: 'User.prototype', body: 'greet()' },
    { name: 'Object.prototype', body: 'toString()' },
    { name: 'null', body: fa ? 'پایان زنجیره' : 'end of chain' },
  ]

  return (
    <Shell
      title={fa ? 'Class روی Prototype می‌نشیند' : 'Classes Sit on Prototypes'}
      kicker={fa ? 'زیر پوستهٔ class' : 'Beneath the class syntax'}
      lede={fa ? 'وقتی ویژگی پیدا نشود، جاوااسکریپت زنجیرهٔ prototype را طی می‌کند.' : 'When a property is missing, JavaScript walks the prototype chain until it finds the value or reaches null.'}
    >
      <div className="prototype-grid interactive">
        <div className="prototype-chain">
          {chain.map((item, index) => (
            <button type="button" className={active === index ? 'is-active' : ''} onClick={() => setActive(index)} key={item.name}>
              <strong>{item.name}</strong>
              <code>{item.body}</code>
              {index < chain.length - 1 && <i>↓ [[Prototype]]</i>}
            </button>
          ))}
        </div>
        <div className="prototype-lookup">
          <small>{fa ? 'جست‌وجوی ویژگی' : 'Property lookup'}</small>
          <code>profile.greet()</code>
          <div className="lookup-path">{chain.slice(0, Math.max(2, active + 1)).map((item) => <span key={item.name}>{item.name}</span>)}</div>
          <strong>{active < 2 ? '"Hello, Hosein!"' : (fa ? 'undefined — پیدا نشد' : 'undefined — not found')}</strong>
        </div>
      </div>
      <div className="js-method-row">
        <span><code>class</code>{fa ? ' نمونه می‌سازد' : ' creates instances'}</span>
        <span><code>prototype</code>{fa ? ' متدها را به اشتراک می‌گذارد' : ' shares methods'}</span>
        <span><code>extends</code>{fa ? ' زنجیره‌ها را پیوند می‌دهد' : ' links prototype chains'}</span>
      </div>
    </Shell>
  )
}

/* 10 — Architecture capstone */
export function JsFrontSlide10() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [action, setAction] = useState('LOAD_DATA')
  const [log, setLog] = useState([fa ? 'برنامه شروع شد' : 'App initialized'])
  const actions = ['LOAD_DATA', 'FILTER_USERS', 'SELECT_USER']
  const dispatch = (name) => {
    setAction(name)
    setLog((items) => [`dispatch(${name})`, ...items].slice(0, 4))
  }

  return (
    <Shell
      title={fa ? 'سیستمی فکر کنید' : 'Think in Systems'}
      kicker={fa ? 'پایان پردهٔ VIII · معماری' : 'Act VIII finale · architecture'}
      lede={fa ? 'برنامهٔ قابل نگهداری UI، action، state و API را با جریان دادهٔ روشن پیوند می‌دهد.' : 'A maintainable app connects UI, actions, state, and async services through an explicit data flow.'}
      className="advanced-finale"
    >
      <div className="architecture-app interactive">
        <div className="architecture-flow">
          <div><span>01</span><strong>UI</strong><small>{fa ? 'قصد کاربر' : 'user intent'}</small></div><i>→</i>
          <div><span>02</span><strong>Actions</strong><small>{action}</small></div><i>→</i>
          <div><span>03</span><strong>Store</strong><small>{fa ? 'منبع واحد حقیقت' : 'single source of truth'}</small></div><i>→</i>
          <div><span>04</span><strong>API</strong><small>async / await</small></div>
        </div>
        <div className="architecture-console">
          <div className="architecture-actions">
            {actions.map((name) => (
              <button type="button" className={action === name ? 'is-active' : ''} onClick={() => dispatch(name)} key={name}>{name}</button>
            ))}
          </div>
          <div className="architecture-log">
            <strong>{fa ? 'گزارش رویداد' : 'Event log'}</strong>
            {log.map((item, index) => <code key={`${item}-${index}`}>› {item}</code>)}
          </div>
        </div>
      </div>
      <div className="advanced-summary">
        <div><strong>{fa ? 'مدل اجرا' : 'Execution model'}</strong><span>{fa ? 'پشته، scope و صف‌ها را بشناسید.' : 'Know the stack, scope, and queues.'}</span></div>
        <div><strong>{fa ? 'جریان داده' : 'Predictable data flow'}</strong><span>{fa ? 'ورودی را بدون تغییر پنهان تبدیل کنید.' : 'Transform input without hidden mutation.'}</span></div>
        <div><strong>{fa ? 'پایداری' : 'Resilience'}</strong><span>{fa ? 'خطا و شکست async را مدیریت کنید.' : 'Handle errors and async failure states.'}</span></div>
        <div><strong>{fa ? 'معماری' : 'Architecture'}</strong><span>{fa ? 'ماژول‌های متمرکز با قرارداد روشن.' : 'Compose focused modules with clear contracts.'}</span></div>
      </div>
    </Shell>
  )
}
