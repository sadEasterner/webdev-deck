import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import ReactCategory from './reactCategory'
import { useLang } from '../i18n'

const STUDENTS = [
  { id: 1, name: 'Ada', city: 'Tehran' },
  { id: 2, name: 'Linus', city: 'Isfahan' },
  { id: 3, name: 'Grace', city: 'Tehran' },
]

function StudentRow({ student, itemKey, fa }) {
  const [note, setNote] = useState(`Note for ${student.name}`)
  return <li className="rx-map-row">
    <div><strong>{student.name}</strong><small>{student.city} · key={itemKey}</small></div>
    <label>{fa ? 'یادداشت محلی این ردیف' : 'This row’s local note'}
      <input aria-label={`${student.name} ${fa ? 'یادداشت' : 'note'}`} value={note} onChange={e => setNote(e.target.value)} />
    </label>
  </li>
}

export default function MapAndKeys() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [students, setStudents] = useState(STUDENTS)
  const [step, setStep] = useState(0)
  const [strategy, setStrategy] = useState('id')
  const [round, setRound] = useState(0)
  const complete = step >= students.length
  const last = students[Math.min(step, students.length) - 1]
  const visible = students.slice(0, step)
  function reset(nextStrategy = strategy) {
    setStudents(STUDENTS)
    setStep(0)
    setStrategy(nextStrategy)
    setRound(n => n + 1)
  }
  const code = `const visible = students.slice(0, step);\n\n<ul>\n  {visible.map((student, index) => (\n    <StudentRow\n      key={${strategy === 'id' ? 'student.id' : 'index'}}\n      student={student}\n    />\n  ))}\n</ul>`
  return <div className="slide react-act rx-map-lesson">
    <ReactCategory topic={11} />
    <p className="kicker">{fa ? 'فهرست‌ها · آزمایش map و هویت' : 'Lists · map and identity experiment'}</p>
    <h1 className="slide-title">{fa ? 'map به JSX + key پایدار' : 'map to JSX + Stable Keys'}</h1>
    <p className="lede">{fa ? 'map برای هر عضو آرایه یک خروجی JSX می‌سازد. با دکمه‌ها آیتم‌ها را مرحله‌به‌مرحله آشکار کنید؛ سپس ترتیب را تغییر دهید تا نقش key در حفظ state هر ردیف را ببینید.' : 'map creates a JSX result for each array item. Reveal items one at a time, then change the order to see how keys preserve each row’s state.'}</p>
    <div className="rx-chips interactive">
      <button type="button" aria-pressed={strategy === 'id'} className={strategy === 'id' ? 'is-active' : ''} onClick={() => reset('id')}>{fa ? 'key با ID پایدار' : 'Stable ID keys'}</button>
      <button type="button" aria-pressed={strategy === 'index'} className={strategy === 'index' ? 'is-active' : ''} onClick={() => reset('index')}>{fa ? 'آزمایش key با index' : 'Try index keys'}</button>
    </div>
    <div className="rx-chips interactive rx-map-controls">
      <button type="button" disabled={complete} onClick={() => setStep(n => Math.min(n + 1, students.length))}>{fa ? 'آیتم بعدی' : 'Next iteration'}</button>
      <button type="button" disabled={complete} onClick={() => setStep(students.length)}>{fa ? 'نمایش همه' : 'Run all'}</button>
      <button type="button" disabled={!complete || students.length < 2} onClick={() => setStudents(items => [...items].reverse())}>{fa ? 'معکوس کردن ترتیب' : 'Reverse order'}</button>
      <button type="button" disabled={!complete || students.length === 0} onClick={() => setStudents(items => items.slice(1))}>{fa ? 'حذف اولین ردیف' : 'Remove first'}</button>
      <button type="button" onClick={() => reset()}>{fa ? 'شروع دوباره' : 'Reset'}</button>
    </div>
    <p className="rx-note" role="status" aria-live="polite">{fa ? `خروجی: ${visible.length} از ${students.length} آیتم` : `Output: ${visible.length} of ${students.length} items`}</p>
    <div className="rx-two">
      <div className="rx-panel">
        <small>{fa ? 'آرایهٔ ورودی → callback → JSX خروجی' : 'INPUT ARRAY → CALLBACK → JSX OUTPUT'}</small>
        <ol className="rx-map-source" dir="ltr">{students.map((s, i) => <li key={s.id} className={i < step ? 'is-visited' : ''}><code>{`[${i}] { id: ${s.id}, name: "${s.name}" }`}</code></li>)}</ol>
        <p>{last ? (fa ? `callback اخیر: student.name = "${last.name}"؛ خروجی یک StudentRow است.` : `Latest callback: student.name = "${last.name}"; returns one StudentRow.`) : (fa ? 'برای شروع روی «آیتم بعدی» کلیک کنید.' : 'Click Next iteration to begin.')}</p>
        <ul className="rx-list" key={`${strategy}-${round}`}>
          {visible.map((student, index) => <StudentRow key={strategy === 'id' ? student.id : index} itemKey={strategy === 'id' ? student.id : index} student={student} fa={fa} />)}
        </ul>
        {complete && students.length === 0 && <p>{fa ? 'فهرست خالی است. برای ادامه شروع دوباره را بزنید.' : 'The list is empty. Reset to try again.'}</p>}
      </div>
      <div>
        <CodeBlock lang="jsx" label={fa ? 'همان انتخاب key در پیش‌نمایش' : 'Same key strategy as the preview'} code={code} highlightLines={[6]} />
        <CodeBlock lang="jsx" label="StudentRow · local state" code={'function StudentRow({ student }) {\n  const [note, setNote] = useState(\n    `Note for ${student.name}`\n  );\n  return (\n    <li>\n      <strong>{student.name}</strong>\n      <input value={note}\n        onChange={e => setNote(e.target.value)} />\n    </li>\n  );\n}'} />
      </div>
    </div>
    <div className="rx-panel rx-map-explanation">
      <h3>{fa ? 'آزمایش: یادداشت را تغییر دهید، سپس ترتیب را معکوس کنید' : 'Try it: edit a note, then reverse the order'}</h3>
      <p>{strategy === 'id'
        ? (fa ? 'با ID پایدار، یادداشت همراه همان دانشجو جابه‌جا می‌شود. پس از نمایش همه، یادداشت Ada را تغییر دهید و ترتیب را معکوس یا ردیف اول را حذف کنید.' : 'With stable IDs, the note moves with its student. Run all, edit Ada’s note, then reverse the order or remove the first row.')
        : (fa ? 'با index، state به جایگاه وصل است. پس از نمایش همه، یادداشت Ada را تغییر و ترتیب را معکوس کنید؛ Grace یادداشت Ada را می‌گیرد. key مربوط به هویت است، نه فقط رفع هشدار.' : 'With index keys, state belongs to a position. Run all, edit Ada’s note, then reverse: Grace inherits Ada’s note. A key controls identity, not just warnings.')}</p>
    </div>
    <p className="rx-note">{fa ? 'این نمایش آموزشی با slice آیتم‌ها را آشکار می‌کند؛ map واقعی همگام است و در هر رندر همهٔ اعضای آرایهٔ فعلی را پردازش می‌کند. تغییر روش key آزمایش و یادداشت‌ها را ریست می‌کند.' : 'This teaching demo reveals items with slice; real map is synchronous and processes the entire current array on every render. Switching key strategies resets the experiment and notes.'}</p>
  </div>
}
