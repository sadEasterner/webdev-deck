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

function ChipRow({ items, active, onPick }) {
  return (
    <div className="rx-chips interactive">
      {items.map((item, i) => (
        <button type="button" key={item} aria-pressed={active === i} className={active === i ? 'is-active' : ''} onClick={() => onPick(i)}>
          {item}
        </button>
      ))}
    </div>
  )
}

function Concept({ label, title, body }) {
  return (
    <div className="rx-panel">
      <small>{label}</small>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  )
}

// Foundation lessons precede props, state, and the existing interactive examples.
export { ReactSlide1, ReactSlide2, ReactSlide3, ReactSlide4 } from './reactIntro'

export function ReactSlide5() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [name, setName] = useState('Ada')
  return (
    <Shell
      topic={5}
      title={fa ? 'Props به پایین می‌روند' : 'Props Flow Down'}
      kicker={fa ? 'داده از والد به فرزند' : 'Parent → child data'}
      lede={fa ? 'props ورودی کامپوننت از والد است: متن، عدد، شیء یا تابع. فرزند آن را از پارامتر تابع می‌خواند و با تغییر ورودی دوباره رندر می‌شود؛ props را تغییر ندهید.' : 'Props are inputs passed from a parent: text, numbers, objects, or functions. A child reads them from its function parameter and re-renders when inputs change. Treat props as read-only.'}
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
      topic={6}
      title={fa ? 'useState حافظهٔ کامپوننت است' : 'useState Is Component Memory'}
      kicker={fa ? 'هوک state' : 'State hook'}
      lede={fa ? 'state حافظهٔ داده‌های متغیر بین رندرهاست. useState مقدار فعلی و تابع تغییر آن را برمی‌گرداند؛ مقدار اولیه در شروع استفاده می‌شود. Hook را بالای تابع صدا بزنید و برای تغییر مقدار از setter استفاده کنید.' : 'State remembers changing data between renders. useState returns the current value and a setter; the initial value is used when the component mounts. Call this Hook at the top level and use the setter to request a new render.'}
    >
      <div className="rx-counter interactive">
        <strong>{count}</strong>
        <div>
          <button type="button" onClick={() => setCount((c) => c - 1)}>−</button>
          <button type="button" onClick={() => setCount(0)}>{fa ? 'ریست' : 'Reset'}</button>
          <button type="button" onClick={() => setCount((c) => c + 1)}>+</button>
        </div>
      </div>
      <CodeBlock lang="jsx" code={`const [count, setCount] = useState(0);\n\n<button onClick={() => setCount(c => c + 1)}>\n  {count}\n</button>`} />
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
      topic={7}
      title={fa ? 'کلیک ← setState ← رندر دوباره' : 'Click → setState → Re-render'}
      kicker={fa ? 'چرخهٔ تعامل' : 'Interaction loop'}
      lede={fa ? 'هندلر رویداد تابعی است که هنگام تعامل کاربر اجرا می‌شود. کلیک setter را صدا می‌زند و رندر بعدی مقدار جدید را می‌خواند؛ اگر مقدار بعدی به قبلی وابسته است، از updater تابعی استفاده کنید.' : 'An event handler is a function that runs when the user interacts. A click calls the setter, then the next render reads the updated state. Use a functional updater when the next value depends on the previous one.'}
    >
      <div className={`rx-loop ${flash ? 'is-flash' : ''}`}>
        <span>1 · onClick</span><i>→</i>
        <span>2 · setLikes</span><i>→</i>
        <span className={flash ? 'is-on' : ''}>3 · re-render</span><i>→</i>
        <span>4 · UI ({likes})</span>
      </div>
      <button type="button" className="rx-like interactive" onClick={like}>♥ {likes}</button>
      <CodeBlock lang="jsx" code={`function LikeButton() {\n  const [likes, setLikes] = useState(0);\n  return (\n    <button onClick={() => setLikes(n => n + 1)}>\n      ♥ {likes}\n    </button>\n  );\n}`} />
    </Shell>
  )
}

export function ReactSlide8() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      topic={8}
      title={fa ? 'Fragmentها ریشهٔ اضافه نمی‌سازند' : 'Fragments Avoid Extra Roots'}
      kicker={fa ? '<> … </>' : '<> … </>'}
      lede={fa ? 'Fragment چند عنصر هم‌سطح را در یک خروجی JSX گروه‌بندی می‌کند، بدون ساخت عنصر اضافی در DOM. شکل کوتاه <>...</> است؛ اگر در فهرست key لازم دارید از Fragment با نام استفاده کنید.' : 'A Fragment groups sibling elements into one JSX output without adding a DOM wrapper. Use the shorthand <>...</>; if a list item needs a key, use the named Fragment form with key.'}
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

export { DayOneRules as ReactSlide9 } from './reactRules'

export function ReactSlide10() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [likes, setLikes] = useState(0)
  const [following, setFollowing] = useState(false)
  return (
    <Shell
      topic={10}
      title={fa ? 'تکلیف: کارت Like' : 'Capstone: Like Card'}
      kicker={fa ? 'پایان پردهٔ X' : 'Act X finale'}
      lede={fa ? 'آموخته‌ها را در یک کارت ترکیب کنید: نام از props، شمارندهٔ like و وضعیت follow از useState. ابتدا ظاهر ثابت را بسازید، سپس هندلرها را وصل کنید؛ تغییر یک دکمه نباید state دیگری را تغییر دهد.' : 'Combine the foundations in one card: a name from props, a like count and a follow flag from useState. Start with static markup, then attach event handlers. Each button should update only its own state.'}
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
