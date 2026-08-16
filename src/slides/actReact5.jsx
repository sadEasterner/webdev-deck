import { createContext, useContext, useMemo, useState } from 'react'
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

const ThemeCtx = createContext('dark')

export function ReactSlide41() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const files = ['src/main.jsx', 'src/App.jsx', 'src/components/', 'src/hooks/', '.env']
  return (
    <Shell
      title={fa ? 'چیدمان فایل Vite' : 'Vite File Layout'}
      kicker={fa ? 'پردهٔ XIV · ساختار اپ برای API' : 'Act XIV · app structure for an API client'}
      lede={fa ? 'entrypoint، صفحات، کامپوننت‌ها و هوک‌ها را جدا کنید.' : 'Separate the entrypoint, pages, components, and hooks.'}
    >
      <div className="rx-files">
        {files.map((f) => (
          <div key={f}><span>JS</span><strong>{f}</strong></div>
        ))}
      </div>
      <CodeBlock lang="jsx" code={`// main.jsx\ncreateRoot(document.getElementById('root')).render(<App />);`} />
    </Shell>
  )
}

export function ReactSlide42() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'CSS کنار کامپوننت' : 'CSS with Components'}
      kicker={fa ? 'استایل محدود' : 'Scoped by convention'}
      lede={fa ? 'یک فایل CSS برای هر صفحه یا الگوی مشترک نگه دارید.' : 'Keep one CSS file per page or shared pattern.'}
    >
      <CodeBlock
        lang="css"
        code={`.student-card {\n  padding: 1rem;\n  border-radius: 12px;\n}\n\n.student-card.is-selected {\n  border-color: var(--accent);\n}`}
      />
    </Shell>
  )
}

export function ReactSlide43() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [route, setRoute] = useState('list')
  return (
    <Shell
      title={fa ? 'مسیریابی کلاینت' : 'Client Routing'}
      kicker={fa ? 'URL = کدام نما' : 'URL = which view'}
      lede={fa ? 'آدرس مشخص می‌کند کدام صفحه دیده می‌شود — بدون رفرش کامل.' : 'The address decides which page is visible — without a full reload.'}
    >
      <div className="rx-chips interactive">
        {['list', 'detail/1', 'new'].map((r) => (
          <button type="button" key={r} className={route === r ? 'is-active' : ''} onClick={() => setRoute(r)}>/{r}</button>
        ))}
      </div>
      <div className="rx-preview-card"><strong>/{route}</strong><small>{fa ? 'صفحهٔ فعلی' : 'current page'}</small></div>
      <CodeBlock lang="jsx" code={`// conceptual\nif (path === '/students') return <StudentList />;\nif (path.startsWith('/students/')) return <StudentDetail />;`} />
    </Shell>
  )
}

export function ReactSlide44() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [theme, setTheme] = useState('dark')
  return (
    <Shell
      title={fa ? 'Context برای prop drilling' : 'Context to Avoid Prop Drilling'}
      kicker={fa ? 'سبک و محدود' : 'Light and rare'}
      lede={fa ? 'برای دادهٔ سراسری کم‌تغییر مثل theme. برای همه چیز Context نسازید.' : 'For rarely changing global data like theme. Do not Context everything.'}
    >
      <ThemeCtx.Provider value={theme}>
        <div className="rx-chips interactive">
          <button type="button" className={theme === 'dark' ? 'is-active' : ''} onClick={() => setTheme('dark')}>dark</button>
          <button type="button" className={theme === 'light' ? 'is-active' : ''} onClick={() => setTheme('light')}>light</button>
        </div>
        <ThemeProbe fa={fa} />
      </ThemeCtx.Provider>
      <CodeBlock lang="jsx" code={`const ThemeContext = createContext('dark');\nconst theme = useContext(ThemeContext);`} />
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
      title={fa ? 'هوک سفارشی useStudents' : 'Custom Hook useStudents'}
      kicker={fa ? 'منطق را جدا کنید' : 'Extract the logic'}
      lede={fa ? 'fetch و state را در یک هوک بگذارید تا صفحه تمیز بماند.' : 'Put fetch and state in a hook so the page stays clean.'}
    >
      <CodeBlock
        lang="jsx"
        code={`function useStudents() {\n  const [students, setStudents] = useState([]);\n  const [status, setStatus] = useState('idle');\n  // fetch + cancel here\n  return { students, status, reload };\n}\n\nfunction StudentPage() {\n  const { students, status } = useStudents();\n  ...\n}`}
      />
    </Shell>
  )
}

export function ReactSlide46() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'VITE_API_URL' : 'VITE_API_URL'}
      kicker={fa ? 'آدرس سرور در env' : 'Server URL in env'}
      lede={fa ? 'آدرس Django را در کد سخت نکنید — از متغیر محیطی بخوانید.' : 'Do not hardcode the Django URL — read it from an environment variable.'}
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
      title={fa ? 'خطای JSON در UI' : 'Error JSON in the UI'}
      kicker={fa ? 'قرارداد خطا' : 'Error contract'}
      lede={fa ? 'بدنهٔ خطای API را بخوانید و پیام را به کاربر نشان دهید.' : 'Read the API error body and show a message to the user.'}
    >
      <CodeBlock
        lang="jsx"
        code={`const res = await fetch(url);\nif (!res.ok) {\n  const body = await res.json().catch(() => ({}));\n  throw new Error(body.detail || 'Request failed');\n}`}
      />
      <div className="rx-preview-card is-error"><strong>{fa ? 'ایمیل قبلاً ثبت شده' : 'Email already registered'}</strong></div>
    </Shell>
  )
}

export function ReactSlide48() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'صفحه از قطعات' : 'Compose Pages from Parts'}
      kicker={fa ? 'ترکیب' : 'Composition'}
      lede={fa ? 'صفحه فقط قطعات را کنار هم می‌گذارد؛ منطق در هوک‌ها می‌ماند.' : 'A page only arranges pieces; logic stays in hooks.'}
    >
      <div className="rx-split">
        {['StudentPage', 'useStudents', 'StudentList', 'StudentDetail', 'AddForm'].map((n) => (
          <div key={n}><strong>{n}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function ReactSlide49() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'آماده برای Django' : 'Ready for Django'}
      kicker={fa ? 'مرز فرانت و بک' : 'Frontend / backend boundary'}
      lede={fa ? 'React نمایش و تعامل است. Django داده، قوانین و امنیت است.' : 'React is display and interaction. Django is data, rules, and security.'}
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
      title={fa ? 'تکلیف: درخت Students SPA' : 'Capstone: Students SPA Tree'}
      kicker={fa ? 'پایان پردهٔ XIV' : 'Act XIV finale'}
      lede={fa ? 'درخت کامپوننت اپ دانشجویان را برای اتصال به Django آماده کنید.' : 'Map the Students SPA component tree ready to connect to Django.'}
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
