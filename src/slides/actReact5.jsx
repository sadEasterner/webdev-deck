import { createContext, useContext, useMemo, useState } from 'react'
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

const ThemeCtx = createContext('dark')

export function ReactSlide41() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const files = ['src/main.jsx', 'src/App.jsx', 'src/components/', 'src/hooks/', '.env']
  return (
    <Shell
      topic={41}
      title={fa ? 'چیدمان فایل Vite' : 'Vite File Layout'}
      kicker={fa ? 'پردهٔ XIV · ساختار اپ برای API' : 'Act XIV · app structure for an API client'}
      lede={fa ? 'با رشد پروژه، entrypoint، صفحات، قطعات رابط و Hookهای مشترک را جدا کنید. main.jsx ریشه را نصب می‌کند و App.jsx رابط اصلی را ترکیب می‌کند. پوشه‌های components و hooks قرارداد سازمان‌دهی هستند، نه الزام Vite.' : 'As the project grows, separate the entrypoint, pages, reusable UI, and shared Hooks. main.jsx mounts the root and App.jsx composes the interface. components/ and hooks/ are organizational conventions, not Vite requirements.'}
    >
      <div className="rx-files">
        {files.map((f) => (
          <div key={f}><span>JS</span><strong>{f}</strong></div>
        ))}
      </div>
      <CodeBlock lang="jsx" code={`// src/main.jsx\nimport { createRoot } from 'react-dom/client';\nimport App from './App.jsx';\n\ncreateRoot(document.getElementById('root')).render(<App />);`} />
    </Shell>
  )
}

export function ReactSlide42() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={42}
      title={fa ? 'CSS کنار کامپوننت' : 'CSS with Components'}
      kicker={fa ? 'استایل محدود' : 'Scoped by convention'}
      lede={fa ? 'CSS معمولی را برای کلاس سراسری import کنید؛ نام کلاس خودکار محدود به کامپوننت نیست. CSS Modules با *.module.css نگاشت کلاس محلی می‌دهد. شیء style برای مقدار پویا مفید است، نه الزام همهٔ استایل‌ها.' : 'Import ordinary CSS for global class styles; class names are not automatically scoped to a component. CSS Modules (*.module.css) give locally scoped class mappings. Inline style objects are useful for dynamic values, not required for all styling.'}
    >
      <CodeBlock
        lang="css"
        code={`.student-card {\n  padding: 1rem;\n  border-radius: 12px;\n}\n\n.student-card.is-selected {\n  border-color: var(--accent);\n}`}
      />
      <CodeBlock lang="jsx" code={`// Global CSS\nimport './StudentCard.css';\n// JSX: <article className="student-card" />\n\n// CSS Modules alternative\nimport styles from './StudentCard.module.css';\n// JSX: <article className={styles.card} />`} />
    </Shell>
  )
}

export { default as ReactSlide43 } from './reactRouterLesson'

export function ReactSlide44() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [theme, setTheme] = useState('dark')
  return (
    <Shell
      topic={44}
      title={fa ? 'Context برای prop drilling' : 'Context to Avoid Prop Drilling'}
      kicker={fa ? 'سبک و محدود' : 'Light and rare'}
      lede={fa ? 'Context مقدار را بدون عبور props از تمام لایه‌ها به فرزندان دور می‌دهد. createContext آن را می‌سازد، Provider مقدار می‌دهد و useContext می‌خواند و دنبال می‌کند. با props شروع و برای دادهٔ مشترک Context استفاده کنید.' : 'Context passes a value to distant descendants without forwarding props through every layer. createContext creates it; a Provider supplies it; useContext reads and subscribes to it. Start with props and use Context for genuinely shared data.'}
    >
      <ThemeCtx.Provider value={theme}>
        <div className="rx-chips interactive">
          <button type="button" className={theme === 'dark' ? 'is-active' : ''} onClick={() => setTheme('dark')}>dark</button>
          <button type="button" className={theme === 'light' ? 'is-active' : ''} onClick={() => setTheme('light')}>light</button>
        </div>
        <ThemeProbe fa={fa} />
      </ThemeCtx.Provider>
      <CodeBlock lang="jsx" code={`const ThemeContext = createContext('dark');\n\nfunction App() {\n  return (\n    <ThemeContext.Provider value="light">\n      <Toolbar />\n    </ThemeContext.Provider>\n  );\n}\nfunction Toolbar() {\n  const theme = useContext(ThemeContext);\n  return <p>Theme: {theme}</p>;\n}`} />
    </Shell>
  )
}

function ThemeProbe({ fa }) {
  const theme = useContext(ThemeCtx)
  return <div className="rx-preview-card"><small>useContext</small><strong>{theme}</strong><small>{fa ? 'بدون عبور از هر لایه' : 'no pass-through props'}</small></div>
}

export function ReactSlide45() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={45}
      title={fa ? 'هوک سفارشی useStudents' : 'Custom Hook useStudents'}
      kicker={fa ? 'منطق را جدا کنید' : 'Extract the logic'}
      lede={fa ? 'Hook سفارشی منطق stateدار قابل استفاده را بسته‌بندی و قواعد Hook را رعایت می‌کند. useStudents داده و status می‌دهد؛ صفحه روش نمایش را تعیین می‌کند. هر فراخوانی state مستقل دارد و پس از cleanup نتیجهٔ کهنه نادیده گرفته می‌شود.' : 'A custom Hook packages reusable stateful logic and follows the same Hook rules. useStudents returns data and status; the page decides how to display them. Each call owns independent state, and the request ignores stale results after cleanup.'}
    >
      <CodeBlock
        lang="jsx"
        code={`// imports: useState and useEffect from 'react'\nfunction useStudents() {\n  const [students, setStudents] = useState([]);\n  const [status, setStatus] = useState('loading');\n  useEffect(() => {\n    let ignore = false;\n    fetch('/api/students/')\n      .then(r => {\n        if (!r.ok) throw new Error('HTTP ' + r.status);\n        return r.json();\n      })\n      .then(data => {\n        if (!ignore) { setStudents(data); setStatus('success'); }\n      })\n      .catch(() => { if (!ignore) setStatus('error'); });\n    return () => { ignore = true; };\n  }, []);\n  return { students, status };\n}\n// Inside StudentPage:\nconst { students, status } = useStudents();`}
      />
    </Shell>
  )
}

export function ReactSlide46() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={46}
      title={fa ? 'VITE_API_URL' : 'VITE_API_URL'}
      kicker={fa ? 'آدرس سرور در env' : 'Server URL in env'}
      lede={fa ? 'Vite متغیر VITE_* را هنگام build به مرورگر می‌دهد؛ تنظیم عمومی است، نه secret. آدرس پایهٔ Django را از import.meta.env بخوانید؛ پس از تغییر .env سرور توسعه را ریست و برای محصول دوباره build کنید.' : 'Vite exposes VITE_* variables to the browser at build time, so they are public configuration, never secrets. Read the Django base URL from import.meta.env; restart the dev server after .env changes and rebuild for production changes.'}
    >
      <CodeBlock
        lang="bash"
        code={`# .env\nVITE_API_URL=http://localhost:8000`}
      />
      <CodeBlock
        lang="jsx"
        code={`const base = import.meta.env.VITE_API_URL;\nfetch(\`\${base}/api/students/\`);`}
      />
    </Shell>
  )
}

export function ReactSlide47() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={47}
      title={fa ? 'خطای JSON در UI' : 'Error JSON in the UI'}
      kicker={fa ? 'قرارداد خطا' : 'Error contract'}
      lede={fa ? 'بدنهٔ پاسخ ناموفق را با احتیاط بخوانید چون خطا ممکن است JSON یا متن باشد. پیام اعتبارسنجی را به فیلد مربوط وصل و ورودی را حفظ کنید. درخواست ناموفق و crash رندر مدیریت متفاوت می‌خواهند.' : 'Read a failed response body defensively because errors may be JSON or plain text. Map API validation messages to the relevant fields and preserve input. A rejected request and a rendering crash require different handling.'}
    >
      <CodeBlock
        lang="jsx"
        code={`const res = await fetch(url);\nif (!res.ok) {\n  const body = await res.json().catch(() => ({}));\n  throw new Error(body.detail || 'Request failed');\n}`}
      />
      <div className="rx-preview-card is-error"><strong>{fa ? 'ایمیل قبلاً ثبت شده' : 'Email already registered'}</strong></div>
    </Shell>
  )
}

export { ReactEcosystem as ReactSlide48 } from './reactOverview'

export function ReactSlide49() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={49}
      title={fa ? 'آماده برای Django' : 'Ready for Django'}
      kicker={fa ? 'مرز فرانت و بک' : 'Frontend / backend boundary'}
      lede={fa ? 'در این اپ React نمایش، تعامل و درخواست و Django دیتابیس، اعتبارسنجی سرور، مجوز و احراز هویت را مدیریت می‌کند. درخواست cross-origin ممکن است CORS و تغییر مبتنی بر cookie تنظیم درست credentials و CSRF لازم داشته باشد.' : 'In this app React owns display, interaction, and requests; Django owns database access, server validation, permissions, and authentication. Cross-origin requests may need CORS, and cookie-based mutations need the correct credentials and CSRF setup.'}
    >
      <div className="rx-two">
        <div className="rx-preview-card"><small>React</small><strong>UI · state · fetch</strong></div>
        <div className="rx-preview-card"><small>Django</small><strong>DB · auth · API</strong></div>
      </div>
    </Shell>
  )
}

export function ReactSlide50() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tree = useMemo(
    () => ['App', 'Router', 'StudentPage', 'useStudents()', 'StudentList', 'StudentDetail', 'AddForm'],
    []
  )
  const [active, setActive] = useState(0)
  return (
    <Shell
      topic={50}
      title={fa ? 'تکلیف: درخت Students SPA' : 'Capstone: Students SPA Tree'}
      kicker={fa ? 'پایان پردهٔ XIV' : 'Act XIV finale'}
      lede={fa ? 'دسته‌ها را در Students SPA کوچک ترکیب کنید: کامپوننت و props، state و callback، فهرست و فرم، وضعیت درخواست و cleanup، سپس مسیر و تنظیم API. پیش از بهینه‌سازی اختیاری جریان کاربر را بررسی کنید.' : 'Combine the categories into a small Students SPA: components and props, state and callbacks, lists and forms, request status and cleanup, then routing and API configuration. Verify the user flow before adding optional optimizations.'}
      className="react-act--capstone"
    >
      <div className="rx-tree-list interactive">
        {tree.map((node, i) => (
          <button type="button" key={node} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)} style={{ paddingInlineStart: `${0.5 + Math.min(i, 4) * 0.55}rem` }}>
            {node}
          </button>
        ))}
      </div>
      <div className="rx-task">{fa ? 'تحویل: اسکچ فایل‌ها + useStudents + VITE_API_URL.' : 'Deliver: file sketch + useStudents + VITE_API_URL.'}</div>
    </Shell>
  )
}
