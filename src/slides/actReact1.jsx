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

function ChipRow({ items, active, onPick }) {
  return (
    <div className="rx-chips interactive">
      {items.map((item, i) => (
        <button type="button" key={item} className={active === i ? 'is-active' : ''} onClick={() => onPick(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}

function Concept({ label, title, body, code, lang = 'jsx' }) {
  return (
    <div className="rx-panel">
      <small>{label}</small>
      <h3>{title}</h3>
      <p>{body}</p>
      {code && <CodeBlock lang={lang} code={code} />}
    </div>
  )
}

/* Act X — React on the Screen */
export function ReactSlide1() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(1)
  const steps = fa
    ? [['state', 'دادهٔ فعلی'], ['render', 'UI = f(state)'], ['event', 'کاربر تغییر می‌دهد']]
    : [['state', 'current data'], ['render', 'UI = f(state)'], ['event', 'user changes it']]
  return (
    <Shell
      title={fa ? 'چرا React؟' : 'Why React?'}
      kicker={fa ? 'پردهٔ X · React روی صفحه' : 'Act X · React on the screen'}
      lede={fa ? 'رابط یک تابع از state است. وقتی state عوض شود، صفحه دوباره رسم می‌شود.' : 'The UI is a function of state. When state changes, React paints again.'}
    >
      <div className="rx-pipeline interactive">
        {steps.map(([label, body], i) => (
          <button type="button" key={label} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            <strong>{label}</strong>
            <small>{body}</small>
            {i < 2 && <i>{fa ? '←' : '→'}</i>}
          </button>
        ))}
      </div>
      <Concept
        label={fa ? 'مدل ذهنی' : 'MENTAL MODEL'}
        title={steps[active][0]}
        body={steps[active][1]}
        code={`// UI = f(state)\nfunction App() {\n  const [likes, setLikes] = useState(0);\n  return <button>{likes}</button>;\n}`}
      />
    </Shell>
  )
}

export function ReactSlide2() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  return (
    <Shell
      title={fa ? 'JSX شبیه HTML است، اما JS است' : 'JSX Looks Like HTML, But It Is JS'}
      kicker={fa ? 'نحو' : 'Syntax'}
      lede={fa ? 'JSX باید یک ریشه داشته باشد. attributeها camelCase هستند.' : 'JSX needs one root. Attributes use camelCase.'}
    >
      <ChipRow items={['JSX', 'HTML']} active={mode} onPick={setMode} />
      <div className="rx-two">
        <CodeBlock
          lang={mode === 0 ? 'jsx' : 'html'}
          code={
            mode === 0
              ? `return (\n  <div className="card">\n    <h2>{name}</h2>\n    <button onClick={like}>Like</button>\n  </div>\n);`
              : `<div class="card">\n  <h2>Hosein</h2>\n  <button onclick="like()">Like</button>\n</div>`
          }
        />
        <Concept
          label={fa ? 'تفاوت' : 'DIFFERENCE'}
          title={mode === 0 ? 'className · onClick' : 'class · onclick'}
          body={fa ? 'در JSX از className و onClick استفاده کنید — نه class و onclick.' : 'In JSX use className and onClick — not class and onclick.'}
        />
      </div>
    </Shell>
  )
}

export function ReactSlide3() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'کامپوننت‌های تابعی' : 'Function Components'}
      kicker={fa ? 'قطعهٔ قابل استفادهٔ مجدد' : 'Reusable pieces'}
      lede={fa ? 'یک کامپوننت تابعی JSX برمی‌گرداند. نام با حرف بزرگ شروع می‌شود.' : 'A function component returns JSX. Its name starts with a capital letter.'}
    >
      <div className="rx-two">
        <CodeBlock lang="jsx" code={`function Avatar({ name }) {\n  return <span className="avatar">{name[0]}</span>;\n}\n\nfunction App() {\n  return <Avatar name="Hosein" />;\n}`} />
        <div className="rx-preview-card">
          <span className="rx-avatar">H</span>
          <strong>Avatar</strong>
          <small>{fa ? 'یک کامپوننت = یک مسئولیت' : 'one component = one job'}</small>
        </div>
      </div>
    </Shell>
  )
}

export function ReactSlide4() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'یک فایل، یک کامپوننت' : 'One File, One Component'}
      kicker={fa ? 'ساختار پروژه' : 'Project shape'}
      lede={fa ? 'فایل‌ها را کوچک و خوانا نگه دارید. هر فایل یک قطعهٔ واضح صادر می‌کند.' : 'Keep files small and readable. Each file exports one clear piece.'}
    >
      <div className="rx-files">
        {['App.jsx', 'Avatar.jsx', 'LikeButton.jsx'].map((f, i) => (
          <div key={f} className={i === 0 ? 'is-active' : ''}>
            <span>JS</span>
            <strong>{f}</strong>
            <small>{i === 0 ? 'compose' : 'export default'}</small>
          </div>
        ))}
      </div>
      <CodeBlock lang="jsx" code={`// Avatar.jsx\nexport default function Avatar({ name }) {\n  return <span>{name[0]}</span>;\n}`} />
    </Shell>
  )
}

export function ReactSlide5() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [name, setName] = useState('Ada')
  return (
    <Shell
      title={fa ? 'Props به پایین می‌روند' : 'Props Flow Down'}
      kicker={fa ? 'داده از والد به فرزند' : 'Parent → child data'}
      lede={fa ? 'والد داده می‌فرستد. فرزند فقط می‌خواند — props را عوض نکنید.' : 'Parents pass data. Children read it — never mutate props.'}
    >
      <ChipRow items={['Ada', 'Linus', 'Grace']} active={['Ada', 'Linus', 'Grace'].indexOf(name)} onPick={(i) => setName(['Ada', 'Linus', 'Grace'][i])} />
      <div className="rx-two">
        <div className="rx-tree">
          <div className="is-parent">App <code>name="{name}"</code></div>
          <i>↓ props</i>
          <div className="is-child">Greeting <strong>Hello, {name}</strong></div>
        </div>
        <CodeBlock lang="jsx" code={`function Greeting({ name }) {\n  return <p>Hello, {name}</p>;\n}\n\n<Greeting name="${name}" />`} />
      </div>
    </Shell>
  )
}

export function ReactSlide6() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [count, setCount] = useState(0)
  return (
    <Shell
      title={fa ? 'useState حافظهٔ کامپوننت است' : 'useState Is Component Memory'}
      kicker={fa ? 'هوک state' : 'State hook'}
      lede={fa ? 'useState یک مقدار و یک تابع به‌روزرسانی برمی‌گرداند.' : 'useState returns a value and an updater function.'}
    >
      <div className="rx-counter interactive">
        <strong>{count}</strong>
        <div>
          <button type="button" onClick={() => setCount((c) => c - 1)}>−</button>
          <button type="button" onClick={() => setCount(0)}>{fa ? 'ریست' : 'Reset'}</button>
          <button type="button" onClick={() => setCount((c) => c + 1)}>+</button>
        </div>
      </div>
      <CodeBlock lang="jsx" code={`const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(count + 1)}>\n  {count}\n</button>`} />
    </Shell>
  )
}

export function ReactSlide7() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [likes, setLikes] = useState(0)
  const [flash, setFlash] = useState(false)
  const like = () => {
    setLikes((n) => n + 1)
    setFlash(true)
    setTimeout(() => setFlash(false), 400)
  }
  return (
    <Shell
      title={fa ? 'کلیک ← setState ← رندر دوباره' : 'Click → setState → Re-render'}
      kicker={fa ? 'چرخهٔ تعامل' : 'Interaction loop'}
      lede={fa ? 'رویداد هندلر را صدا می‌زند، state عوض می‌شود، React دوباره JSX را اجرا می‌کند.' : 'An event runs a handler, state changes, React runs the function again.'}
    >
      <div className={`rx-loop ${flash ? 'is-flash' : ''}`}>
        <span>1 · onClick</span><i>→</i>
        <span>2 · setLikes</span><i>→</i>
        <span className={flash ? 'is-on' : ''}>3 · re-render</span><i>→</i>
        <span>4 · UI ({likes})</span>
      </div>
      <button type="button" className="rx-like interactive" onClick={like}>♥ {likes}</button>
      <CodeBlock lang="jsx" code={`function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return (\n    <button onClick={() => setLikes(likes + 1)}>\n      ♥ {likes}\n    </button>\n  );\n}`} />
    </Shell>
  )
}

export function ReactSlide8() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Fragmentها ریشهٔ اضافه نمی‌سازند' : 'Fragments Avoid Extra Roots'}
      kicker={fa ? '<> … </>' : '<> … </>'}
      lede={fa ? 'وقتی چند عنصر هم‌سطح لازم است بدون div اضافی، از Fragment استفاده کنید.' : 'When you need sibling elements without an extra div, use a Fragment.'}
    >
      <div className="rx-two">
        <CodeBlock lang="jsx" code={`return (\n  <>\n    <h1>Students</h1>\n    <StudentList />\n  </>\n);`} />
        <Concept
          label="TIP"
          title={fa ? 'بدون DOM اضافه' : 'No extra DOM node'}
          body={fa ? '<> همان React.Fragment است.' : '<> is shorthand for React.Fragment.'}
        />
      </div>
    </Shell>
  )
}

export function ReactSlide9() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tips = fa
    ? ['کامپوننت با حرف بزرگ', 'props فقط خواندنی', 'state برای چیزهایی که عوض می‌شوند']
    : ['Capitalize component names', 'Props are read-only', 'State for things that change']
  return (
    <Shell
      title={fa ? 'قواعد روز اول' : 'Day-One Rules'}
      kicker={fa ? 'عادت‌های سالم' : 'Healthy habits'}
      lede={fa ? 'این سه قاعده از بیشتر باگ‌های مبتدی جلوگیری می‌کنند.' : 'These three rules prevent most beginner bugs.'}
    >
      <div className="rx-rules">
        {tips.map((tip, i) => (
          <div key={tip}><span>{String(i + 1).padStart(2, '0')}</span><strong>{tip}</strong></div>
        ))}
      </div>
      <CodeBlock lang="jsx" code={`// ✅ function Card() { ... }\n// ❌ function card() { ... }\n\n// ✅ setCount(count + 1)\n// ❌ props.count = 5`} />
    </Shell>
  )
}

export function ReactSlide10() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [likes, setLikes] = useState(0)
  const [following, setFollowing] = useState(false)
  return (
    <Shell
      title={fa ? 'تکلیف: کارت Like' : 'Capstone: Like Card'}
      kicker={fa ? 'پایان پردهٔ X' : 'Act X finale'}
      lede={fa ? 'یک کارت با state برای like و follow بسازید — فقط props و useState.' : 'Build a card with like and follow state — only props and useState.'}
      className="react-act--capstone"
    >
      <div className="rx-cap-card interactive">
        <span className="rx-avatar">HS</span>
        <div>
          <strong>Hosein Seifi</strong>
          <small>{fa ? 'توسعه‌دهندهٔ وب' : 'Web developer'}</small>
        </div>
        <button type="button" className={following ? 'is-on' : ''} onClick={() => setFollowing((v) => !v)}>
          {following ? (fa ? 'دنبال می‌کنید ✓' : 'Following ✓') : (fa ? 'دنبال کردن' : 'Follow')}
        </button>
        <button type="button" onClick={() => setLikes((n) => n + 1)}>♥ {likes}</button>
      </div>
      <div className="rx-task">{fa ? 'تحویل: کامپوننت Card با useState برای likes و following.' : 'Deliver: Card component with useState for likes and following.'}</div>
    </Shell>
  )
}
