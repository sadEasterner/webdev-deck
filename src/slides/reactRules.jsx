import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import ReactCategory from './reactCategory'
import { useLang } from '../i18n'

const foundation = [
  { title: ['Components', 'کامپوننت‌ها'], rules: [
    ['Capitalize component names', 'نام کامپوننت با حرف بزرگ', 'Use <Card /> for your component; <card> is treated as a browser tag.', 'برای کامپوننت از <Card /> استفاده کنید؛ <card> تگ مرورگر محسوب می‌شود.'],
    ['Define components at module level', 'تعریف در سطح ماژول', 'Defining a component inside another creates a new component type on each render and can reset its state.', 'تعریف کامپوننت داخل کامپوننت دیگر در هر رندر نوع جدیدی می‌سازد و ممکن است state را ریست کند.'],
    ['Render with JSX', 'استفاده با JSX', 'Write <Card name="Ada" />; let React call the function and manage its identity and Hooks.', 'از <Card name="Ada" /> استفاده کنید تا React تابع، هویت و Hookهای آن را مدیریت کند.'],
    ['Treat props as read-only', 'props فقط خواندنی است', 'Receive data through parameters. Request changes through callbacks instead of modifying the parent’s objects.', 'داده را از پارامتر بگیرید. برای تغییر، callback را صدا بزنید؛ شیء والد را تغییر ندهید.'],
    ['Match imports to exports', 'هماهنگی import و export', 'Default exports use imports without braces; named exports use matching names inside braces.', 'default export بدون آکولاد و named export با نام یکسان داخل آکولاد import می‌شود.'],
    ['Compose small responsibilities', 'ترکیب مسئولیت‌های کوچک', 'Separate reusable pieces such as Avatar and LikeButton; one component per file is a convention, not a requirement.', 'قطعاتی مانند Avatar و LikeButton را جدا کنید؛ یک کامپوننت در هر فایل قرارداد است، نه الزام.']
  ], code: 'function Card({ name }) {\n  return <article>{name}</article>;\n}\n\nexport default function App() {\n  return <Card name="Ada" />;\n}' },
  { title: ['JSX', 'JSX'], rules: [
    ['Group sibling elements', 'گروه‌بندی عناصر هم‌سطح', 'Wrap adjacent tags in one parent or <>...</>. A Fragment adds no extra DOM node.', 'تگ‌های کنار هم را داخل والد یا <>...</> بگذارید. Fragment عنصر اضافی در DOM نمی‌سازد.'],
    ['Close every tag', 'بستن تمام تگ‌ها', 'Write <img /> and <input />; nested markup must have correctly matched closing tags.', 'از <img /> و <input /> استفاده کنید؛ تگ‌های تو‌در‌تو باید پایان درست داشته باشند.'],
    ['Use React attribute names', 'نام attribute در React', 'Use className, htmlFor, and onClick. Keep the hyphens in aria-* and data-*.', 'از className، htmlFor و onClick استفاده کنید. خط تیرهٔ aria-* و data-* را نگه دارید.'],
    ['Braces hold expressions', 'آکولاد برای عبارت', 'Use {name}, {price * quantity}, or a ternary; write statements such as const and if before return.', 'از {name}، {price * quantity} یا ternary استفاده کنید؛ const و if را پیش از return بنویسید.'],
    ['Inline styles are objects', 'استایل inline یک شیء است', 'Use style={{ backgroundColor: "navy" }}. Property names are camelCase; CSS classes are also available.', 'از style={{ backgroundColor: "navy" }} استفاده کنید. نام ویژگی camelCase است؛ کلاس CSS هم قابل استفاده است.'],
    ['Return multiline JSX in parentheses', 'پرانتز برای خروجی چندخطی', 'Write return (...) with the opening parenthesis on the same line. A bare newline after return can return undefined.', 'پرانتز آغاز return (...) را در همان خط بگذارید؛ خط جدید بعد از return می‌تواند undefined برگرداند.']
  ], code: 'return (\n  <>\n    <label htmlFor="name">Name</label>\n    <input id="name" className="field" />\n    <p style={{ color: "navy" }}>{name}</p>\n  </>\n);' },
  { title: ['State & Hooks', 'state و Hook'], rules: [
    ['Use setters for state', 'تغییر state با setter', 'Assigning to a local variable does not request a render. Call setCount to update component memory.', 'تغییر متغیر محلی درخواست رندر نمی‌دهد. برای تغییر حافظهٔ کامپوننت setCount را صدا بزنید.'],
    ['Update from the previous value', 'تغییر بر اساس مقدار قبلی', 'Use setCount(c => c + 1) when the next value depends on the previous one; this also works with queued updates.', 'اگر مقدار بعدی به قبلی وابسته است، setCount(c => c + 1) بنویسید؛ این روش برای تغییرهای صف‌شده هم درست است.'],
    ['State is a render snapshot', 'state تصویر یک رندر است', 'Calling a setter schedules another render; the variable in the current handler still contains this render’s value.', 'setter رندر بعدی را برنامه‌ریزی می‌کند؛ متغیر در هندلر فعلی هنوز مقدار همین رندر را دارد.'],
    ['Keep Hook calls at the top level', 'Hook در بالای تابع', 'Call useState and useEffect before conditional returns, never inside loops, event handlers, or conditions.', 'useState و useEffect را پیش از return شرطی صدا بزنید، نه داخل حلقه، هندلر یا شرط.'],
    ['Keep objects and arrays immutable', 'تغییرناپذیری شیء و آرایه', 'Create new values with spread, map, or filter. Avoid push, splice, or directly assigning object fields in state.', 'با spread، map یا filter مقدار جدید بسازید. از push، splice یا تغییر مستقیم ویژگی شیء state پرهیز کنید.'],
    ['Derive values during render', 'محاسبهٔ مقدار مشتق هنگام رندر', 'Calculate totals and filtered lists from existing data. Avoid a second state variable that must stay synchronized.', 'جمع و فهرست فیلترشده را از دادهٔ موجود حساب کنید؛ state دوم نیازمند همگام‌سازی نسازید.']
  ], code: 'const [count, setCount] = useState(0);\nconst [items, setItems] = useState([]);\n\nfunction addItem(item) {\n  setItems(previous => [...previous, item]);\n  setCount(previous => previous + 1);\n}\nconst total = items.length;' },
  { title: ['Events & rendering', 'رویداد و رندر'], rules: [
    ['Pass the handler function', 'ارسال تابع هندلر', 'onClick={handleClick} runs on a click. onClick={handleClick()} calls it during rendering.', 'onClick={handleClick} هنگام کلیک اجرا می‌شود؛ onClick={handleClick()} هنگام رندر آن را صدا می‌زند.'],
    ['Use a wrapper to pass arguments', 'آرگومان با تابع واسط', 'Write onClick={() => removeStudent(id)} to call your handler with data when clicked.', 'برای ارسال داده هنگام کلیک از onClick={() => removeStudent(id)} استفاده کنید.'],
    ['Keep rendering pure', 'رندر خالص', 'Do not mutate external data, start timers, fetch, or write to the DOM inside the render calculation.', 'در محاسبهٔ رندر دادهٔ بیرونی را تغییر ندهید، تایمر نسازید، fetch نکنید و DOM را تغییر ندهید.'],
    ['Avoid accidental form submission', 'جلوگیری از submit ناخواسته', 'Buttons inside forms submit by default. Give non-submit actions type="button".', 'دکمهٔ داخل فرم به‌طور پیش‌فرض submit می‌کند. برای کار دیگر type="button" بگذارید.'],
    ['Use boolean conditions for &&', 'شرط بولی برای &&', 'items.length > 0 && <List /> avoids rendering the number 0 when the array is empty.', 'items.length > 0 && <List /> هنگام خالی بودن آرایه از نمایش صفر جلوگیری می‌کند.'],
    ['Return null to hide a component', 'null برای عدم نمایش', 'A component can return null when it should render nothing. Keep Hook calls before that conditional return.', 'برای عدم نمایش می‌توانید null برگردانید؛ Hookها را پیش از آن return شرطی صدا بزنید.']
  ], code: 'function Actions({ items, onRemove }) {\n  return (\n    <>\n      {items.length > 0 && <p>{items.length} items</p>}\n      <button type="button" onClick={() => onRemove(1)}>\n        Remove student 1\n      </button>\n    </>\n  );\n}' }
]

const lists = [
  { title: ['Map & keys', 'map و key'], rules: [
    ['Return one element per item', 'خروجی برای هر آیتم', 'map creates a new array. A callback with a { block } needs an explicit return; (...) has an implicit return.', 'map آرایهٔ جدید می‌سازد. callback با بلوک { } به return صریح نیاز دارد؛ (...) خروجی ضمنی دارد.'],
    ['Put key on the outer mapped element', 'key روی عنصر بیرونی map', 'Use <StudentRow key={s.id} student={s} />. A key hidden inside StudentRow does not identify the siblings.', 'از <StudentRow key={s.id} student={s} /> استفاده کنید؛ key داخل StudentRow هویت عناصر هم‌سطح را تعیین نمی‌کند.'],
    ['Keys are unique among siblings', 'key یکتا بین هم‌سطح‌ها', 'Database IDs work well. The same key can appear in separate lists; duplicate keys in one list are invalid.', 'ID دیتابیس مناسب است. key یکسان در دو فهرست جدا مجاز است؛ در یک فهرست تکراری نباشد.'],
    ['Keep the key stable', 'key پایدار', 'Do not generate Math.random() or a new UUID during render. Create an ID when adding the item and store it in the data.', 'هنگام رندر Math.random() یا UUID جدید نسازید. ID را هنگام ایجاد آیتم بسازید و در داده نگه دارید.'],
    ['Index keys identify positions', 'key با index هویت جایگاه است', 'Index keys are risky if items reorder, are inserted, or removed. Local input state can move to the wrong student.', 'اگر آیتم جابه‌جا، اضافه یا حذف شود index خطرناک است؛ state ورودی ممکن است به دانشجوی اشتباه منتقل شود.'],
    ['key is not a normal prop', 'key یک prop معمولی نیست', 'React uses key internally. Pass id={s.id} separately if the child needs to read the ID. Use <Fragment key={s.id}> for multiple sibling tags.', 'React از key داخلی استفاده می‌کند. اگر فرزند ID لازم دارد id={s.id} جدا بدهید. برای چند تگ هم‌سطح از <Fragment key={s.id}> استفاده کنید.']
  ], code: 'const rows = students.map(student => {\n  return (\n    <StudentRow\n      key={student.id}\n      id={student.id}\n      student={student}\n    />\n  );\n});\nreturn <ul>{rows}</ul>;' },
  { title: ['Lists & shared data', 'فهرست و دادهٔ مشترک'], rules: [
    ['Filter before mapping', 'filter پیش از map', 'Select the data you want first, then transform it into JSX. Derive the result from the current source array.', 'ابتدا دادهٔ لازم را انتخاب و سپس به JSX تبدیل کنید. نتیجه را از آرایهٔ اصلی فعلی محاسبه کنید.'],
    ['Handle empty results', 'نتیجهٔ خالی', 'Render a helpful message when there are no matching items; an empty list should have an intentional UI.', 'اگر آیتم مطابق وجود ندارد پیام مفید بدهید؛ فهرست خالی هم باید رابط مشخص داشته باشد.'],
    ['Copy before sorting or reversing', 'کپی پیش از sort و reverse', 'sort() and reverse() mutate an array. Use [...items].sort(...) or [...items].reverse() when updating state.', 'sort() و reverse() آرایه را تغییر می‌دهند. برای state از [...items].sort(...) یا [...items].reverse() استفاده کنید.'],
    ['Remove with filter, update with map', 'حذف با filter و تغییر با map', 'Match the stable ID rather than the display position when updating or removing a record.', 'برای تغییر یا حذف رکورد ID پایدار را مقایسه کنید، نه جایگاه نمایشی را.'],
    ['Lift shared state to the common parent', 'state مشترک در والد مشترک', 'Keep one source of truth when a list and detail view need the same selection. Pass values and callbacks down.', 'اگر فهرست و جزئیات یک انتخاب دارند، یک منبع حقیقت نگه دارید. مقدار و callback را به فرزندان بدهید.']
  ], code: 'const visible = students.filter(s => s.city === city);\n\nfunction removeStudent(id) {\n  setStudents(previous => previous.filter(s => s.id !== id));\n}\nfunction reverseStudents() {\n  setStudents(previous => [...previous].reverse());\n}' },
  { title: ['Forms', 'فرم‌ها'], rules: [
    ['Pair value with onChange', 'value همراه onChange', 'For a controlled text input, initialize with "" and update state from event.target.value.', 'ورودی متن کنترل‌شده را با "" آغاز و با event.target.value به‌روز کنید.'],
    ['Checkboxes use checked', 'checked برای checkbox', 'Bind checked to a boolean and read event.target.checked. value does not represent whether a box is checked.', 'checked را به boolean وصل و event.target.checked را بخوانید؛ value وضعیت تیک نیست.'],
    ['Handle submission on the form', 'submit روی خود فرم', 'Use onSubmit and preventDefault when handling submission in the client. This also supports Enter from an input.', 'برای ارسال کلاینت از onSubmit و preventDefault استفاده کنید؛ Enter از ورودی هم کار می‌کند.'],
    ['Validate on both client and server', 'اعتبارسنجی کلاینت و سرور', 'Client checks give fast feedback. Django must still validate requests because browser checks can be bypassed.', 'کلاینت بازخورد سریع می‌دهد؛ Django هم باید درخواست را اعتبارسنجی کند چون بررسی مرورگر قابل دور زدن است.'],
    ['Label inputs and show actionable errors', 'برچسب و خطای قابل فهم', 'Associate labels using htmlFor/id; explain which value needs fixing and preserve the user’s input on errors.', 'با htmlFor/id برچسب را وصل کنید؛ مقدار نیازمند اصلاح را مشخص و هنگام خطا ورودی کاربر را حفظ کنید.']
  ], code: 'function handleSubmit(event) {\n  event.preventDefault();\n  if (!name.trim()) return;\n  onAdd({ name: name.trim() });\n}\n\n<form onSubmit={handleSubmit}>\n  <label htmlFor="name">Name</label>\n  <input id="name" value={name}\n    onChange={e => setName(e.target.value)} />\n  <button type="submit">Add</button>\n</form>' }
]

function Rules({ topic, groups, title, intro }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const group = groups[active]
  return <div className="slide react-act rx-rule-lesson">
    <ReactCategory topic={topic} />
    <p className="kicker">{fa ? 'راهنمای قواعد · انتخاب یک دسته' : 'Rulebook · choose a category'}</p>
    <h1 className="slide-title">{title[fa ? 1 : 0]}</h1>
    <p className="lede">{intro[fa ? 1 : 0]}</p>
    <div className="rx-chips interactive">
      {groups.map((g, i) => <button type="button" key={i} aria-pressed={active === i} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>{g.title[fa ? 1 : 0]}</button>)}
    </div>
    <div className="rx-rules">
      {group.rules.map((rule, i) => <div key={i}><span>{String(i + 1).padStart(2, '0')}</span><strong>{rule[fa ? 1 : 0]}</strong><small>{rule[fa ? 3 : 2]}</small></div>)}
    </div>
    <CodeBlock lang="jsx" code={group.code} />
  </div>
}

export function DayOneRules() {
  return <Rules topic={9} groups={foundation} title={['Day-One Rules', 'قواعد روز اول']} intro={['A practical rulebook for components, JSX, state, Hooks, and events. Each numbered rule explains what to do and why; choose a category to explore its examples.', 'راهنمای عملی کامپوننت، JSX، state، Hook و رویداد. هر قاعدهٔ شماره‌دار می‌گوید چه کار کنید و چرا؛ برای دیدن مثال‌ها دسته را انتخاب کنید.']} />
}

export function ListAndFormRules() {
  return <Rules topic={12} groups={lists} title={['List & Form Rules', 'قواعد فهرست و فرم']} intro={['Use this checklist after the map-and-keys experiment: keep item identity stable, update arrays safely, share data clearly, and handle input and submission deliberately.', 'پس از آزمایش map و key این چک‌لیست را بررسی کنید: هویت پایدار آیتم، تغییر امن آرایه، دادهٔ مشترک روشن و مدیریت درست ورودی و ارسال فرم.']} />
}
