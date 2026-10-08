import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import ReactCategory from './reactCategory'
import { useLang } from '../i18n'

const lessons = [
  {
    title: ['1 · Install', '۱ · نصب'],
    body: ['react-router-dom adds client-side routing: match a URL to a component, navigate without a full reload, and support browser Back/Forward. Use the v7 declarative API for this course. It supports React/react-dom 18+ and needs Node.js 20+; the Node.js 24 LTS setup from the Vite lesson works.', 'react-router-dom مسیریابی کلاینت را اضافه می‌کند: تطبیق URL با کامپوننت، ناوبری بدون رفرش کامل و پشتیبانی Back/Forward مرورگر. در این دوره از API declarative نسخهٔ ۷ استفاده کنید. React و react-dom نسخهٔ ۱۸ به بالا و Node.js نسخهٔ ۲۰ به بالا لازم است؛ Node.js 24 LTS درس Vite مناسب است.'],
    code: 'cd my-react-app\nnpm install react-router-dom@7\nnpm list react-router-dom\nnpm run dev', lang: 'bash', label: 'Terminal · in your Vite React project',
    points: [
      ['Run this inside your own app folder, where package.json exists. npm adds the package and updates the lockfile.', 'این دستور را داخل پوشهٔ اپ خود، کنار package.json، اجرا کنید. npm بسته را اضافه و lockfile را به‌روز می‌کند.'],
      ['This lesson consistently imports from react-router-dom. The v7 docs often import from react-router; react-router-dom v7 re-exports those APIs for compatibility.', 'در این درس همهٔ importها از react-router-dom هستند. مستندات v7 اغلب از react-router وارد می‌کنند؛ react-router-dom v7 برای سازگاری این APIها را دوباره export می‌کند.']
    ], source: 'https://reactrouter.com/7.18.4/upgrading/v6'
  },
  {
    title: ['2 · Wrap the app', '۲ · پوشش اپ'],
    body: ['BrowserRouter provides routing context and reads the browser URL. Wrap App once at the root; Routes, Link, and routing Hooks must be inside that router. Keep the root div in index.html supplied by Vite.', 'BrowserRouter زمینهٔ مسیریابی را فراهم و URL مرورگر را می‌خواند. App را یک‌بار در ریشه پوشش دهید؛ Routes، Link و Hook مسیریابی باید داخل router باشند. div ریشهٔ index.html قالب Vite را نگه دارید.'],
    code: 'import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\nimport { BrowserRouter } from "react-router-dom";\nimport App from "./App.jsx";\nimport "./index.css";\n\ncreateRoot(document.getElementById("root")).render(\n  <StrictMode>\n    <BrowserRouter>\n      <App />\n    </BrowserRouter>\n  </StrictMode>\n);', label: 'src/main.jsx',
    points: [['Do not put another BrowserRouter inside App. A nested router is not how you define nested routes.', 'BrowserRouter دیگری داخل App نگذارید. router تو‌در‌تو روش تعریف مسیر تو‌در‌تو نیست.']],
    source: 'https://reactrouter.com/7.18.4/start/declarative/installation'
  },
  {
    title: ['3 · Routes & pages', '۳ · مسیر و صفحه'],
    body: ['Routes chooses the best matching Route. path describes a URL pattern, and element is the JSX to render. :id is a dynamic segment; useParams reads it as a string. A * route supplies a not-found screen.', 'Routes مناسب‌ترین Route مطابق را انتخاب می‌کند. path الگوی URL و element همان JSX نمایشی است. :id بخش پویاست؛ useParams آن را به شکل رشته می‌خواند. مسیر * صفحهٔ پیدا نشدن را می‌دهد.'],
    code: 'import { Routes, Route, useParams } from "react-router-dom";\n\nfunction StudentDetail() {\n  const { id } = useParams();\n  return <h2>Student {id}</h2>;\n}\n\nexport default function App() {\n  return (\n    <Routes>\n      <Route path="/" element={<h2>Home</h2>} />\n      <Route path="/students" element={<h2>Students</h2>} />\n      <Route path="/students/:id" element={<StudentDetail />} />\n      <Route path="*" element={<h2>Page not found</h2>} />\n    </Routes>\n  );\n}', label: 'src/App.jsx · complete minimal app',
    points: [['Try /, /students, /students/42, and /missing in your app. In Django, urls.py selects a server view; React Router selects a browser component. Django API endpoints remain separate.', 'در اپ خود /، /students، /students/42 و /missing را امتحان کنید. urls.py در Django ویوی سرور را انتخاب می‌کند؛ React Router کامپوننت مرورگر را. مسیرهای API Django جدا می‌مانند.']],
    source: 'https://reactrouter.com/7.18.4/start/declarative/routing'
  },
  {
    title: ['4 · Links & navigation', '۴ · لینک و ناوبری'],
    body: ['Use Link for normal in-app links and NavLink when you need an active-page style. useNavigate performs navigation after an action, such as successful form submission. Use regular anchors for external websites or deliberate document navigation.', 'برای لینک داخلی Link و برای نمایش حالت صفحهٔ فعال NavLink استفاده کنید. useNavigate پس از عملی مثل ارسال موفق فرم ناوبری می‌کند. برای سایت بیرونی یا ناوبری کامل سند از a معمولی استفاده کنید.'],
    code: 'import { Link, NavLink, useNavigate } from "react-router-dom";\n\nexport function Navigation() {\n  const navigate = useNavigate();\n  return (\n    <nav>\n      <Link to="/">Home</Link>\n      <NavLink to="/students" end className={({ isActive }) =>\n        isActive ? "active" : ""\n      }>Students</NavLink>\n      <Link to="/students/42">Student 42</Link>\n      <button type="button" onClick={() => navigate("/students")}>\n        Go to students\n      </button>\n    </nav>\n  );\n}', label: 'src/Navigation.jsx',
    points: [['Import Navigation into App and place <Navigation /> above <Routes>, wrapped together in a Fragment. BrowserRouter from main.jsx supplies context to both.', 'Navigation را در App وارد کنید و <Navigation /> را بالای <Routes> بگذارید؛ هر دو داخل Fragment باشند. BrowserRouter در main.jsx زمینهٔ هر دو را فراهم می‌کند.']],
    source: 'https://reactrouter.com/7.18.4/start/declarative/navigating'
  },
  {
    title: ['5 · Nested routes & Hooks', '۵ · مسیر تو‌در‌تو و Hook'],
    body: ['Nested routes let related pages share a layout. The parent renders Outlet where its matching child should appear. An index route is the default child at the parent URL; child paths are relative.', 'مسیر تو‌در‌تو اجازه می‌دهد صفحات مرتبط چیدمان مشترک داشته باشند. والد در جای فرزند مطابق Outlet می‌گذارد. مسیر index فرزند پیش‌فرض URL والد است؛ path فرزند نسبی است.'],
    code: 'import { Routes, Route, Outlet, Link } from "react-router-dom";\n\nfunction StudentLayout() {\n  return <><Link to="/students">Students</Link><Outlet /></>;\n}\nexport default function App() {\n  return (\n    <Routes>\n      <Route path="students" element={<StudentLayout />}>\n        <Route index element={<h2>Student list</h2>} />\n        <Route path="new" element={<h2>Add student</h2>} />\n      </Route>\n    </Routes>\n  );\n}', label: 'src/App.jsx · alternative nested example',
    points: [
      ['useParams: path values such as id. useSearchParams: query values such as ?city=Tehran. useLocation: the current location. useNavigate: change location after an action.', 'useParams: مقدار مسیر مثل id. useSearchParams: query مثل ?city=Tehran. useLocation: مکان فعلی. useNavigate: تغییر مکان پس از عمل.'],
      ['These are library Hooks, separate from React built-in Hooks. Call them inside components rendered under the router.', 'این‌ها Hook کتابخانه‌اند و با Hook داخلی React تفاوت دارند. آن‌ها را در کامپوننت زیر router فراخوانی کنید.']
    ], source: 'https://reactrouter.com/7.18.4/start/declarative/routing'
  },
  {
    title: ['6 · Rules & deployment', '۶ · قواعد و انتشار'],
    body: ['BrowserRouter uses clean paths such as /students/42. In production, configure the host to serve your built index.html for frontend routes so direct visits and refreshes work. Keep API and asset routes outside that fallback.', 'BrowserRouter مسیر تمیز مثل /students/42 می‌دهد. در محصول میزبان را تنظیم کنید تا برای مسیر فرانت index.html ساخته‌شده را بدهد و بازدید مستقیم و refresh کار کند. مسیر API و فایل را از آن fallback جدا نگه دارید.'],
    points: [
      ['If your host cannot rewrite paths, HashRouter can use /#/students/42 instead. Choose one router for the app.', 'اگر میزبان بازنویسی مسیر ندارد، HashRouter می‌تواند /#/students/42 بدهد. برای اپ یک router انتخاب کنید.'],
      ['Router context errors usually mean Link or a routing Hook sits outside the router. Nested pages not showing usually means the parent forgot Outlet.', 'خطای زمینهٔ router معمولاً یعنی Link یا Hook بیرون router است. نمایش ندادن صفحهٔ تو‌در‌تو معمولاً از نبود Outlet والد است.'],
      ['A route guard can hide a screen, but Django must still enforce authentication and permissions on API requests.', 'guard مسیر می‌تواند صفحه را پنهان کند، اما Django باید همچنان احراز هویت و مجوز درخواست API را بررسی کند.']
    ], source: 'https://reactrouter.com/7.18.4/api/declarative-routers/HashRouter'
  }
]

export default function ReactRouterLesson() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const lesson = lessons[active]
  return <div className="slide react-act rx-intro rx-router-lesson">
    <ReactCategory topic={43} />
    <p className="kicker">{fa ? 'مسیریابی · نصب تا اولین صفحه' : 'Routing · install to your first page'}</p>
    <h1 className="slide-title">{fa ? 'شروع با react-router-dom' : 'Getting Started with react-router-dom'}</h1>
    <p className="lede">{fa ? 'React صفحه را می‌سازد؛ React Router آدرس را به صفحه وصل می‌کند. مراحل زیر را در پروژهٔ Vite خود اجرا کنید تا URL، لینک، پارامتر و صفحهٔ پیدا نشدن داشته باشید.' : 'React builds your UI; React Router connects URLs to pages. Follow these steps in your Vite project to add routes, links, URL parameters, and a not-found screen.'}</p>
    <div className="rx-chips interactive">{lessons.map((item, i) => <button type="button" key={i} aria-pressed={i === active} className={i === active ? 'is-active' : ''} onClick={() => setActive(i)}>{item.title[fa ? 1 : 0]}</button>)}</div>
    <div className="rx-panel"><h3>{lesson.title[fa ? 1 : 0]}</h3><p>{lesson.body[fa ? 1 : 0]}</p>{lesson.points && <ul>{lesson.points.map((point, i) => <li key={i}>{point[fa ? 1 : 0]}</li>)}</ul>}</div>
    {lesson.code && <CodeBlock lang={lesson.lang || 'jsx'} code={lesson.code} label={lesson.label} />}
    <p className="rx-note rx-sources"><a href={lesson.source} target="_blank" rel="noreferrer">{fa ? 'مستندات رسمی React Router v7' : 'Official React Router v7 documentation'}</a></p>
  </div>
}
