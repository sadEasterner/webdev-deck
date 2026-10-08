import { useReducer, useRef, useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import ReactCategory from './reactCategory'
import { useLang } from '../i18n'

function Overview({ topic, title, intro, groups, renderDemo }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const item = groups[active]
  return <div className="slide react-act rx-rule-lesson rx-overview">
    <ReactCategory topic={topic} />
    <p className="kicker">{fa ? 'نمای کلی · کاربرد و یک مثال' : 'Overview · purpose and one example'}</p>
    <h1 className="slide-title">{title[fa ? 1 : 0]}</h1>
    <p className="lede">{intro[fa ? 1 : 0]}</p>
    <div className="rx-chips interactive">{groups.map((g, i) => <button type="button" key={i} className={active === i ? 'is-active' : ''} aria-pressed={active === i} onClick={() => setActive(i)}>{g.title[fa ? 1 : 0]}</button>)}</div>
    <div className="rx-rules">{item.cards.map(([enTitle, faTitle, enBody, faBody], i) => <div key={i}><span>{String(i + 1).padStart(2, '0')}</span><strong>{fa ? faTitle : enTitle}</strong><small>{fa ? faBody : enBody}</small></div>)}</div>
    {renderDemo?.(active, fa)}
    {item.code && <CodeBlock lang="jsx" code={item.code} />}
    <p className="rx-note rx-sources"><a href={item.source} target="_blank" rel="noreferrer">{fa ? 'مرجع رسمی · مطالعهٔ بیشتر' : 'Official reference · learn more'}</a></p>
  </div>
}

const hookGroups = [
  { title: ['State', 'state'], source: 'https://react.dev/reference/react/useReducer', cards: [
    ['useState · simple memory', 'useState · حافظهٔ ساده', 'Choose it for independent changing values such as a count or input. The setter requests a render.', 'برای مقدار متغیر مستقل مثل شمارنده یا ورودی استفاده کنید. setter درخواست رندر می‌دهد.'],
    ['useReducer · organized updates', 'useReducer · تغییرهای منظم', 'Choose it when several actions update related state. dispatch sends an action; a pure reducer returns the next state.', 'وقتی چند عمل state مرتبط را تغییر می‌دهند مناسب است. dispatch عمل را می‌فرستد و reducer خالص state بعدی را برمی‌گرداند.'],
    ['Same rules for both', 'قواعد یکسان', 'Treat state as immutable. Updates are queued; the current handler keeps its render snapshot.', 'state را تغییرناپذیر بدانید. تغییرها صف می‌شوند؛ هندلر فعلی تصویر همین رندر را نگه می‌دارد.']
  ], code: 'function reducer(count, action) {\n  if (action.type === "increment") return count + 1;\n  if (action.type === "reset") return 0;\n  return count;\n}\nconst [count, dispatch] = useReducer(reducer, 0);\n// in a click handler:\ndispatch({ type: "increment" });' },
  { title: ['Context', 'Context'], source: 'https://react.dev/reference/react/useContext', cards: [
    ['useContext · read shared data', 'useContext · خواندن دادهٔ مشترک', 'Read the nearest matching Provider, for example a theme or signed-in user. Consumers update when the provided value changes.', 'نزدیک‌ترین Provider مطابق را بخوانید؛ مثلاً theme یا کاربر فعلی. با تغییر مقدار ارائه‌شده مصرف‌کننده به‌روز می‌شود.'],
    ['Provider supplies the value', 'Provider مقدار را می‌دهد', 'createContext creates a context; useContext reads it. Context distributes data; useState or useReducer can own it.', 'createContext زمینه را می‌سازد و useContext آن را می‌خواند. Context داده را توزیع می‌کند؛ useState یا useReducer می‌تواند مالک آن باشد.']
  ], code: 'const ThemeContext = createContext("light");\n\nfunction App() {\n  return <ThemeContext.Provider value="dark"><Toolbar /></ThemeContext.Provider>;\n}\nfunction Toolbar() {\n  const theme = useContext(ThemeContext);\n  return <p>Theme: {theme}</p>;\n}' },
  { title: ['Refs', 'Ref'], source: 'https://react.dev/reference/react/useRef', cards: [
    ['useRef · remember without rendering', 'useRef · حافظه بدون رندر', 'Store a DOM node or timer ID in ref.current. Changing a ref does not request a render; displayed data belongs in state.', 'عنصر DOM یا ID تایمر را در ref.current نگه دارید. تغییر ref درخواست رندر نمی‌دهد؛ دادهٔ نمایشی باید در state باشد.'],
    ['Use refs for browser actions', 'Ref برای عمل مرورگر', 'Focus an input from an event handler. Read or write refs in handlers or effects; avoid using mutable refs as render data.', 'ورودی را از هندلر focus کنید. ref را در هندلر یا Effect بخوانید یا بنویسید؛ دادهٔ متغیر ref را مبنای رندر نگذارید.']
  ], code: 'const inputRef = useRef(null);\n\nreturn (\n  <>\n    <input ref={inputRef} aria-label="Student name" />\n    <button onClick={() => inputRef.current?.focus()}>\n      Focus input\n    </button>\n  </>\n);' },
  { title: ['Effects', 'Effect'], source: 'https://react.dev/reference/react/useEffect', cards: [
    ['useEffect · external synchronization', 'useEffect · هماهنگی بیرونی', 'Synchronize with a timer, subscription, network, or browser API after commit. Do not use it just to calculate a value.', 'پس از commit با تایمر، اشتراک، شبکه یا API مرورگر هماهنگ شوید. فقط برای محاسبهٔ مقدار از آن استفاده نکنید.'],
    ['Dependencies and cleanup', 'وابستگی و cleanup', 'List reactive values you read. Return cleanup to undo setup before re-running or unmounting. The next chapter walks through this.', 'مقادیر واکنشی خوانده‌شده را در وابستگی‌ها بگذارید. cleanup اثر setup را پیش از اجرای مجدد یا حذف برمی‌گرداند. فصل بعد آن را توضیح می‌دهد.']
  ], code: 'useEffect(() => {\n  const timer = setInterval(() => setCount(c => c + 1), 1000);\n  return () => clearInterval(timer);\n}, []);' },
  { title: ['Performance', 'کارایی'], source: 'https://react.dev/reference/react/useMemo', cards: [
    ['useMemo · cache a calculation', 'useMemo · کش محاسبه', 'Reuse a calculation result while dependencies stay the same. Calculate directly first; cache only if measurements justify it.', 'تا وقتی وابستگی‌ها یکسان‌اند نتیجهٔ محاسبه را استفاده کنید. ابتدا مستقیم محاسبه کنید؛ فقط با دلیل قابل اندازه‌گیری کش کنید.'],
    ['useCallback · cache a function', 'useCallback · کش تابع', 'Preserve a function reference when needed by an optimized child or dependency. It does not call the function.', 'اگر فرزند بهینه‌شده یا وابستگی نیاز دارد، ارجاع تابع را ثابت نگه دارید. این Hook تابع را اجرا نمی‌کند.'],
    ['Responsive UI', 'رابط پاسخ‌گو', 'useTransition marks non-urgent updates; useDeferredValue lets a non-critical view lag behind. These are optional tools, not network debouncing.', 'useTransition تغییر کم‌فوریت و useDeferredValue تأخیر نمای غیرضروری را مدیریت می‌کند. ابزار اختیاری‌اند، نه debounce شبکه.']
  ], code: '// Optional; start with direct calculations.\nconst visible = useMemo(\n  () => students.filter(s => s.city === city),\n  [students, city]\n);\nconst onSelect = useCallback(id => setSelectedId(id), []);' },
  { title: ['Custom Hooks', 'Hook سفارشی'], source: 'https://react.dev/learn/reusing-logic-with-custom-hooks', cards: [
    ['Name reusable logic with use...', 'منطق قابل استفاده با use...', 'A custom Hook combines other Hooks into reusable logic. It returns data or functions, not a UI component.', 'Hook سفارشی Hookهای دیگر را در منطق قابل استفاده ترکیب می‌کند. داده یا تابع برمی‌گرداند، نه کامپوننت رابط.'],
    ['Share logic, not one state instance', 'اشتراک منطق، نه یک state', 'Calling useCounter twice creates independent state. Share one state through a parent or Context when callers must stay synchronized.', 'دو فراخوانی useCounter دو state مستقل دارد. برای هماهنگی، یک state را در والد یا Context به اشتراک بگذارید.']
  ], code: 'function useCounter() {\n  const [count, setCount] = useState(0);\n  return { count, increment: () => setCount(c => c + 1) };\n}\n// Call inside a component or another Hook:\nconst { count, increment } = useCounter();' },
  { title: ['Specialized', 'تخصصی'], source: 'https://react.dev/reference/react/hooks', cards: [
    ['useId · accessible IDs', 'useId · ID دسترس‌پذیر', 'Link labels and descriptions to controls. It is not a list-key generator.', 'برچسب و توضیح را به ورودی وصل کنید. این Hook برای ساخت key فهرست نیست.'],
    ['Layout and library tools', 'ابزار چیدمان و کتابخانه', 'useLayoutEffect: measure before paint. useInsertionEffect: style-library integration. useImperativeHandle: customize an exposed ref.', 'useLayoutEffect: اندازه‌گیری پیش از paint. useInsertionEffect: ادغام کتابخانهٔ استایل. useImperativeHandle: سفارشی‌سازی ref ارائه‌شده.'],
    ['Stores and debugging', 'store و اشکال‌زدایی', 'useSyncExternalStore subscribes to an external store. useDebugValue labels custom Hooks in DevTools. Recognize the names; learn them when needed.', 'useSyncExternalStore به store بیرونی متصل می‌شود. useDebugValue برچسب Hook سفارشی را در DevTools می‌گذارد. فعلاً نام‌ها را بشناسید.']
  ] },
  { title: ['Modern React', 'React جدید'], source: 'https://react.dev/reference/react/hooks', cards: [
    ['React 19+ · actions', 'React 19+ · action', 'useActionState manages action results; useOptimistic gives temporary optimistic UI. react-dom’s useFormStatus reports parent-form status.', 'useActionState نتیجهٔ action و useOptimistic رابط موقت خوش‌بینانه را مدیریت می‌کند. useFormStatus از react-dom وضعیت فرم والد را می‌خواند.'],
    ['Newer APIs · awareness only', 'API جدیدتر · آشنایی کلی', 'use reads resources such as a Promise or Context and has different call rules. useEffectEvent separates effect-only events from reactive synchronization.', 'use منبعی مانند Promise یا Context را می‌خواند و قواعد فراخوانی متفاوت دارد. useEffectEvent رویداد مخصوص Effect را از هماهنگی واکنشی جدا می‌کند.'],
    ['Check the installed React version', 'نسخهٔ نصب‌شده را بررسی کنید', 'This deck runs React 18; these modern APIs are a brief preview, not runnable examples here. Check version-specific docs before using them.', 'این اسلایدها با React 18 اجرا می‌شوند؛ APIهای جدید فقط معرفی کوتاه‌اند، نه مثال قابل اجرا در اینجا. پیش از استفاده مستندات همان نسخه را بخوانید.']
  ] }
]

function CounterDemo({ fa }) {
  const [count, dispatch] = useReducer((state, action) => action === 'reset' ? 0 : state + 1, 0)
  return <div className="rx-counter interactive"><strong>{count}</strong><div><button type="button" onClick={() => dispatch('increment')}>{fa ? 'افزایش با dispatch' : 'Dispatch increment'}</button><button type="button" onClick={() => dispatch('reset')}>{fa ? 'ریست reducer' : 'Reset reducer'}</button></div></div>
}
function RefDemo({ fa }) {
  const ref = useRef(null)
  return <div className="rx-form interactive"><label>{fa ? 'نام دانشجو' : 'Student name'}<input ref={ref} aria-label={fa ? 'نام دانشجو' : 'Student name'} /></label><button type="button" onClick={() => ref.current?.focus()}>{fa ? 'focus ورودی' : 'Focus input'}</button></div>
}
export function HooksOverview() {
  return <Overview topic={26} title={['Hooks: Choose by Purpose', 'Hookها: انتخاب بر اساس کاربرد']} intro={['Hooks give function components access to React features. Begin with state, context, refs, and effects; recognize performance and specialized families without memorizing every API. Ordinary Hooks run at the top level of components or custom Hooks.', 'Hookها امکانات React را به کامپوننت تابعی می‌دهند. از state، Context، ref و Effect شروع کنید؛ دسته‌های کارایی و تخصصی را بدون حفظ تمام APIها بشناسید. Hook معمولی در سطح بالای کامپوننت یا Hook سفارشی اجرا می‌شود.']} groups={hookGroups} renderDemo={(active, fa) => active === 0 ? <CounterDemo fa={fa} /> : active === 2 ? <RefDemo fa={fa} /> : null} />
}

function Draft({ fa }) {
  const [value, setValue] = useState('')
  return <label className="rx-field">{fa ? 'پیش‌نویس پیام' : 'Message draft'}<input aria-label={fa ? 'پیش‌نویس پیام' : 'Message draft'} value={value} onChange={e => setValue(e.target.value)} /></label>
}
function IdentityDemo({ fa }) {
  const [user, setUser] = useState('Ada')
  return <div className="interactive"><div className="rx-chips">{['Ada', 'Grace'].map(name => <button type="button" key={name} aria-pressed={name === user} className={name === user ? 'is-active' : ''} onClick={() => setUser(name)}>{name}</button>)}</div><p className="rx-note">{fa ? `پیام برای ${user}؛ با تغییر گیرنده، key پیش‌نویس را ریست می‌کند.` : `Message to ${user}; switching recipient changes key and resets the draft.`}</p><Draft key={user} fa={fa} /></div>
}
export function StateAndIdentity() {
  return <Overview topic={29} title={['State, Identity & Hook Rules', 'state، هویت و قواعد Hook']} intro={['Before adding state, decide what changes, who owns it, and when it should reset. React associates state with a component’s type, position, and key—not simply its function name.', 'پیش از افزودن state مشخص کنید چه چیزی تغییر می‌کند، مالک آن کیست و چه وقت ریست شود. React state را به نوع، جایگاه و key کامپوننت مرتبط می‌کند، نه فقط نام تابع.']} groups={[
    { title: ['State checklist', 'چک‌لیست state'], source: 'https://react.dev/learn/choosing-the-state-structure', cards: [
      ['Does this need memory?', 'آیا حافظه لازم است؟', 'Use state for changing data shown in the UI; constants and calculations need no extra state.', 'برای دادهٔ متغیر نمایشی state لازم است؛ ثابت و محاسبه state اضافه نمی‌خواهند.'],
      ['Who owns the value?', 'مالک مقدار کیست؟', 'Keep it local when one component needs it; lift it to the nearest common parent for sharing.', 'برای یک مصرف‌کننده محلی نگه دارید؛ برای اشتراک به نزدیک‌ترین والد مشترک منتقل کنید.'],
      ['Avoid conflicting copies', 'پرهیز از کپی ناسازگار', 'Store selectedId, then find the selected record. Group related updates; do not mirror props into state without a reason.', 'selectedId را ذخیره و رکورد را پیدا کنید. تغییرهای مرتبط را گروه‌بندی کنید؛ props را بی‌دلیل در state کپی نکنید.']
    ] },
    { title: ['Identity & reset', 'هویت و ریست'], source: 'https://react.dev/learn/preserving-and-resetting-state', cards: [
      ['Same identity preserves state', 'هویت یکسان state را نگه می‌دارد', 'A re-render is not a fresh mount. Keeping the same component type, tree position, and key preserves its state.', 'رندر دوباره mount جدید نیست. نوع، جایگاه در درخت و key یکسان state را نگه می‌دارد.'],
      ['Unmount or new key resets state', 'حذف یا key جدید state را ریست می‌کند', 'Removing a component discards its state. Use a changed key deliberately when switching records should reset an editor.', 'حذف کامپوننت state آن را از بین می‌برد. اگر تغییر رکورد باید ویرایشگر را ریست کند، آگاهانه key را تغییر دهید.']
    ], code: '// Different recipient => fresh draft state.\n<MessageEditor key={recipient.id} recipient={recipient} />' },
    { title: ['Hook rules', 'قواعد Hook'], source: 'https://react.dev/reference/rules/rules-of-hooks', cards: [
      ['Keep the call order stable', 'ترتیب فراخوانی ثابت', 'Ordinary Hooks run before early returns, never inside conditions, loops, nested functions, or handlers.', 'Hook معمولی پیش از return زودهنگام و خارج از شرط، حلقه، تابع تو‌در‌تو یا هندلر اجرا می‌شود.'],
      ['Only React functions call Hooks', 'فراخوانی فقط در تابع React', 'Call Hooks from function components or custom Hooks. Name custom Hooks with use followed by a capital letter.', 'Hook را از کامپوننت تابعی یا Hook سفارشی صدا بزنید. نام سفارشی با use و سپس حرف بزرگ آغاز می‌شود.'],
      ['Lint dependencies instead of hiding them', 'بررسی وابستگی به‌جای پنهان کردن', 'Use the React Hooks lint rules. Include reactive values read by an Effect; fix the design if dependencies cause unwanted reruns.', 'قواعد lint Hook را استفاده کنید. مقادیر واکنشی خوانده‌شده در Effect را وارد deps کنید؛ اگر اجرای اضافی مشکل است طراحی را اصلاح کنید.']
    ] },
    { title: ['Strict Mode', 'Strict Mode'], source: 'https://react.dev/reference/react/StrictMode', cards: [
      ['Extra checks during development', 'بررسی اضافه در توسعه', 'Strict Mode deliberately repeats render-related work and effect/ref setup checks in development to expose missing cleanup and impurity.', 'Strict Mode در توسعه کار رندر و بررسی setup مربوط به Effect و ref را تکرار می‌کند تا ناخالصی و cleanup ناقص پیدا شود.'],
      ['Fix cleanup; keep the checks', 'cleanup را اصلاح کنید', 'Extra logs in development do not mean production runs everything twice. Make setup safe to repeat and undo it correctly.', 'لاگ اضافه در توسعه به معنی اجرای دوگانهٔ همه‌چیز در محصول نیست. setup را قابل تکرار و cleanup را درست کنید.']
    ], code: 'import { StrictMode } from "react";\nimport { createRoot } from "react-dom/client";\n\ncreateRoot(document.getElementById("root")).render(\n  <StrictMode><App /></StrictMode>\n);' }
  ]} renderDemo={(active, fa) => active === 1 ? <IdentityDemo fa={fa} /> : null} />
}

export function ReactEcosystem() {
  return <Overview topic={48} title={['React Ecosystem: The Complete Map', 'اکوسیستم React: نقشهٔ کامل']} intro={['You have the fundamentals for a small app. These next-step categories explain what larger apps add; learn each when a real requirement calls for it. React handles UI, while frameworks and libraries supply many application features.', 'مبانی لازم برای اپ کوچک را دارید. این دسته‌ها امکانات اپ بزرگ‌تر را معرفی می‌کنند؛ هر کدام را با نیاز واقعی یاد بگیرید. React رابط را مدیریت می‌کند و بسیاری از امکانات اپ از فریم‌ورک و کتابخانه می‌آید.']} groups={[
    { title: ['Accessibility & forms', 'دسترس‌پذیری و فرم'], source: 'https://react.dev/reference/react-dom/components/input', cards: [
      ['Semantic HTML and keyboard support', 'HTML معنایی و صفحه‌کلید', 'Prefer real buttons and labels. Make actions usable with Tab and Enter; show visible focus and descriptive input errors.', 'دکمه و label واقعی استفاده کنید. عمل با Tab و Enter قابل انجام باشد؛ focus واضح و خطای توصیفی بدهید.'],
      ['Controlled or uncontrolled inputs', 'ورودی کنترل‌شده یا مستقل', 'value/checked with onChange gives React control. defaultValue/defaultChecked starts an uncontrolled input managed by the browser; do not switch modes mid-life.', 'value/checked با onChange کنترل React می‌دهد. defaultValue/defaultChecked ورودی مستقل مرورگر را آغاز می‌کند؛ در میانهٔ عمر حالت را عوض نکنید.'],
      ['React 19 form actions', 'action فرم در React 19', 'Know that actions and form-status tools exist. This React 18 lesson uses ordinary onSubmit handlers and explicit request state.', 'وجود action و ابزار وضعیت فرم را بشناسید. این درس React 18 از onSubmit معمولی و state صریح درخواست استفاده می‌کند.']
    ] },
    { title: ['Routing & data', 'مسیریابی و داده'], source: 'https://react.dev/learn/build-a-react-app-from-scratch', cards: [
      ['Routing is a separate layer', 'مسیریابی لایهٔ جداست', 'A router maps URLs to screens, parameters, links, and navigation history. The routing lesson introduces react-router-dom setup, routes, links, and parameters.', 'router آدرس را به صفحه، پارامتر، لینک و تاریخچه تبدیل می‌کند. درس مسیریابی راه‌اندازی react-router-dom، مسیر، لینک و پارامتر را معرفی می‌کند.'],
      ['Server data versus UI state', 'دادهٔ سرور و state رابط', 'API data needs loading, errors, retries, and often caching. A query library or framework can coordinate this; local UI state still belongs in React.', 'دادهٔ API بارگذاری، خطا، تلاش مجدد و اغلب کش لازم دارد. کتابخانهٔ query یا فریم‌ورک هماهنگ می‌کند؛ state رابط همچنان در React است.'],
      ['Choose scope before a store', 'انتخاب دامنه پیش از store', 'Begin with local state, lifting state, and Context. Add an external store only when the application’s sharing requirements justify it.', 'از state محلی، انتقال به والد و Context شروع کنید. store بیرونی را فقط بر اساس نیاز اشتراک اپ اضافه کنید.']
    ] },
    { title: ['Performance & loading', 'کارایی و بارگذاری'], source: 'https://react.dev/reference/react/Suspense', cards: [
      ['Measure before optimizing', 'اندازه‌گیری پیش از بهینه‌سازی', 'Use React DevTools and its Profiler. memo, useMemo, and useCallback can reduce repeated work; keep code correct without them.', 'از React DevTools و Profiler استفاده کنید. memo، useMemo و useCallback تکرار کار را کاهش می‌دهند؛ کد بدون آن‌ها هم باید درست باشد.'],
      ['lazy and Suspense', 'lazy و Suspense', 'lazy loads component code on demand; Suspense shows a fallback while supported content waits. Fetching inside a normal Effect does not automatically activate Suspense.', 'lazy کد کامپوننت را هنگام نیاز می‌گیرد؛ Suspense هنگام انتظار محتوای پشتیبانی‌شده fallback می‌دهد. fetch در Effect معمولی خودکار Suspense را فعال نمی‌کند.'],
      ['Portals · UI outside its DOM container', 'Portal · رابط بیرون از ظرف DOM', 'react-dom’s createPortal renders a modal or tooltip into another DOM node while it remains in the same React tree.', 'createPortal از react-dom مودال یا tooltip را در عنصر DOM دیگری رندر می‌کند، در حالی که در همان درخت React می‌ماند.'],
      ['React Compiler · awareness', 'React Compiler · آشنایی', 'Optional compiler tooling can automate some memoization. It is a project setup choice, not a substitute for pure rendering or correct state.', 'ابزار اختیاری Compiler برخی memoizationها را خودکار می‌کند. انتخاب تنظیم پروژه است، نه جایگزین رندر خالص و state درست.']
    ], code: 'import { lazy, Suspense } from "react";\nconst Reports = lazy(() => import("./Reports.jsx"));\n\n<Suspense fallback={<p>Loading reports...</p>}>\n  <Reports />\n</Suspense>' },
    { title: ['Errors, testing & debugging', 'خطا، تست و اشکال‌زدایی'], source: 'https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary', cards: [
      ['Different errors need different handling', 'خطاهای متفاوت مدیریت متفاوت دارند', 'Catch request failures in async code. Error boundaries show fallback UI for descendant rendering errors; they do not automatically catch event-handler or ordinary async errors.', 'خطای درخواست را در کد async بگیرید. Error boundary برای خطای رندر فرزندان fallback می‌دهد؛ خطای هندلر یا async معمولی را خودکار نمی‌گیرد.'],
      ['Class components · recognize legacy code', 'کامپوننت کلاسی · شناخت کد قدیمی', 'Older code may use classes and lifecycle methods. Write ordinary new components as functions; an error boundary can use a class or a boundary library.', 'کد قدیمی ممکن است کلاس و متد چرخهٔ عمر داشته باشد. کامپوننت جدید معمولی را تابعی بنویسید؛ error boundary می‌تواند کلاس یا کتابخانهٔ boundary باشد.'],
      ['Test user-visible behavior', 'تست رفتار قابل مشاهده', 'Check typing, clicking, validation, loading/error/empty states, and keyboard access. Use component and browser tests instead of asserting internal state variables.', 'تایپ، کلیک، اعتبارسنجی، loading/error/empty و صفحه‌کلید را بررسی کنید. تست کامپوننت و مرورگر را بر رفتار بنا کنید، نه متغیر state داخلی.'],
      ['Read the first useful error', 'اولین خطای مفید را بخوانید', 'Inspect browser Console, Network, React DevTools, and terminal output. A passing build does not guarantee every interactive slide renders.', 'Console، Network، React DevTools و ترمینال را بررسی کنید. build موفق تضمین نمی‌کند تمام اسلایدهای تعاملی رندر شوند.']
    ] },
    { title: ['Rendering & deployment', 'رندر و انتشار'], source: 'https://react.dev/learn/creating-a-react-app', cards: [
      ['Client rendering, SSR, and hydration', 'رندر کلاینت، SSR و hydration', 'This Vite app renders in the browser. SSR produces initial HTML on a server; hydration connects React interactions to that HTML.', 'این اپ Vite در مرورگر رندر می‌شود. SSR ابتدا روی سرور HTML تولید می‌کند؛ hydration تعامل React را به آن وصل می‌کند.'],
      ['Server Components · awareness', 'Server Component · آشنایی', 'Supported frameworks can run components on the server with client components for interactive parts. This plain Vite lesson does not configure that architecture.', 'فریم‌ورک پشتیبانی‌شده کامپوننت سرور را کنار کامپوننت کلاینت تعاملی اجرا می‌کند. این درس سادهٔ Vite آن معماری را تنظیم نمی‌کند.'],
      ['Build, hosting, and API boundaries', 'build، میزبانی و مرز API', 'Publish dist/ after a build. Configure SPA route fallbacks when using history routing. Keep secrets and authorization checks on Django, not in client bundles.', 'پس از build پوشهٔ dist/ را منتشر کنید. برای history routing fallback مسیر تنظیم کنید. secret و بررسی مجوز را در Django نگه دارید، نه bundle کلاینت.']
    ] }
  ]} />
}
