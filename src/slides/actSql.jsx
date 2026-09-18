import { useMemo, useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

const INITIAL_STUDENTS = [
  { id: 1, name: 'Ada', city: 'Tehran', score: 92 },
  { id: 2, name: 'Linus', city: 'Isfahan', score: 67 },
  { id: 3, name: 'Grace', city: 'Tehran', score: 88 },
  { id: 4, name: 'Brendan', city: 'Shiraz', score: 74 },
]

const ENROLLMENTS = [
  { student_id: 1, course: 'HTML' },
  { student_id: 1, course: 'SQL' },
  { student_id: 3, course: 'CSS' },
  { student_id: 4, course: 'JavaScript' },
]

const COLUMNS = ['id', 'name', 'city', 'score']

function Shell({ title, kicker, lede, children, className = '' }) {
  return (
    <div className={`slide sql-act ${className}`}>
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  )
}

function DataTable({
  rows,
  columns = COLUMNS,
  highlightRows,
  highlightCols,
  dimUnmatched = false,
  flashIds,
  onCellClick,
  selectedCell,
  label,
}) {
  return (
    <div className="sql-table-wrap">
      {label && <div className="sql-table-label">{label}</div>}
      <table className="sql-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                className={highlightCols && highlightCols.includes(col) ? 'is-hl-col' : ''}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const matched = !highlightRows || highlightRows.includes(row.id)
            const flashing = flashIds && flashIds.includes(row.id)
            return (
              <tr
                key={row.id ?? `${row.student_id}-${row.course}`}
                className={[
                  matched ? 'is-match' : '',
                  !matched && dimUnmatched ? 'is-dim' : '',
                  flashing ? 'is-flash' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {columns.map((col) => {
                  const isCell =
                    selectedCell &&
                    selectedCell.rowId === row.id &&
                    selectedCell.col === col
                  const isCol = highlightCols && highlightCols.includes(col)
                  return (
                    <td
                      key={col}
                      className={[isCell ? 'is-cell' : '', isCol ? 'is-hl-col' : '']
                        .filter(Boolean)
                        .join(' ')}
                      onClick={
                        onCellClick
                          ? () => onCellClick(row.id, col)
                          : undefined
                      }
                      role={onCellClick ? 'button' : undefined}
                      tabIndex={onCellClick ? 0 : undefined}
                      onKeyDown={
                        onCellClick
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault()
                                onCellClick(row.id, col)
                              }
                            }
                          : undefined
                      }
                    >
                      {row[col]}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ── Slide 1: Why SQL exists ── */
export function SqlSlide1() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(1)
  const nodes = fa
    ? [
        { id: 0, label: 'برنامه', body: 'فرم ثبت‌نام، داشبورد، فروشگاه' },
        { id: 1, label: 'SQL', body: 'زبان پرس‌وجو برای داده' },
        { id: 2, label: 'پایگاه‌داده', body: 'جداول پایدار روی دیسک' },
      ]
    : [
        { id: 0, label: 'App', body: 'Forms, dashboards, shops' },
        { id: 1, label: 'SQL', body: 'The language of data questions' },
        { id: 2, label: 'Database', body: 'Durable tables on disk' },
      ]

  return (
    <Shell
      title={fa ? 'چرا SQL وجود دارد؟' : 'Why SQL Exists'}
      kicker={fa ? 'پردهٔ IX · مبانی SQL' : 'Act IX · SQL basics'}
      lede={
        fa
          ? 'برنامه‌ها داده را در پایگاه‌داده نگه می‌دارند. SQL زبان پرسیدن و نوشتن آن داده است.'
          : 'Apps keep data in a database. SQL is the language they use to ask for it and change it.'
      }
    >
      <div className="sql-pipeline interactive">
        {nodes.map((node, i) => (
          <button
            type="button"
            key={node.label}
            className={`sql-pipeline__node ${active === i ? 'is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            <strong>{node.label}</strong>
            <small>{node.body}</small>
            {i < 2 && <i aria-hidden="true">{fa ? '←' : '→'}</i>}
          </button>
        ))}
      </div>
      <div className="sql-inspector">
        <small>{fa ? 'نقش انتخاب‌شده' : 'SELECTED ROLE'}</small>
        <h3>{nodes[active].label}</h3>
        <p>
          {active === 0 &&
            (fa
              ? 'رابط کاربری داده را جمع می‌کند یا نمایش می‌دهد — اما معمولاً خودش منبع حقیقت نیست.'
              : 'The interface collects or shows data — but it is rarely the source of truth.')}
          {active === 1 &&
            (fa
              ? 'SQL جمله‌هایی مثل SELECT و INSERT است که پایگاه‌داده می‌فهمد.'
              : 'SQL is sentences like SELECT and INSERT that the database understands.')}
          {active === 2 &&
            (fa
              ? 'پایگاه‌داده ردیف‌ها را حتی بعد از بستن برنامه نگه می‌دارد.'
              : 'The database keeps rows even after the app closes.')}
        </p>
        <CodeBlock
          lang="sql"
          label="example.sql"
          code={
            active === 0
              ? `-- App asks the database a question\n-- then shows the answer to the user`
              : active === 1
                ? `SELECT name, city\nFROM students\nWHERE score >= 80;`
                : `-- students table lives in the database\n-- id | name | city | score`
          }
        />
      </div>
    </Shell>
  )
}

/* ── Slide 2: Tables are rows and columns ── */
export function SqlSlide2() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [cell, setCell] = useState({ rowId: 1, col: 'name' })

  return (
    <Shell
      title={fa ? 'جدول یعنی سطر و ستون' : 'Tables Are Rows and Columns'}
      kicker={fa ? 'مدل داده' : 'Data model'}
      lede={
        fa
          ? 'مثل صفحهٔ گسترده فکر کنید: هر سطر یک موجودیت، هر ستون یک ویژگی.'
          : 'Think of a spreadsheet: each row is one entity, each column is one attribute.'
      }
    >
      <div className="sql-two-col interactive">
        <DataTable
          rows={INITIAL_STUDENTS}
          label="students"
          selectedCell={cell}
          highlightRows={[cell.rowId]}
          highlightCols={[cell.col]}
          onCellClick={(rowId, col) => setCell({ rowId, col })}
        />
        <div className="sql-inspector">
          <small>{fa ? 'سلول انتخاب‌شده' : 'SELECTED CELL'}</small>
          <h3>
            {fa ? 'سطر' : 'row'} {cell.rowId} · {cell.col}
          </h3>
          <p>
            {fa
              ? `ستون «${cell.col}» یک ویژگی است. سطر ${cell.rowId} یک دانشجو است.`
              : `Column “${cell.col}” is an attribute. Row ${cell.rowId} is one student.`}
          </p>
          <div className="sql-chip-row">
            <span className="sql-chip sql-chip--row">{fa ? 'سطر = رکورد' : 'row = record'}</span>
            <span className="sql-chip sql-chip--col">{fa ? 'ستون = فیلد' : 'column = field'}</span>
          </div>
        </div>
      </div>
    </Shell>
  )
}

/* ── Slide 3: SELECT reads columns ── */
export function SqlSlide3() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const optional = ['name', 'city', 'score']
  const [picked, setPicked] = useState(['name', 'city'])

  const toggle = (col) => {
    setPicked((prev) => {
      if (prev.includes(col)) {
        if (prev.length === 1) return prev
        return prev.filter((c) => c !== col)
      }
      return [...prev, col]
    })
  }

  const columns = useMemo(() => ['id', ...optional.filter((c) => picked.includes(c))], [picked])
  const selectList = columns.join(', ')

  return (
    <Shell
      title={fa ? 'SELECT ستون‌ها را می‌خواند' : 'SELECT Reads Columns'}
      kicker={fa ? 'خواندن داده' : 'Reading data'}
      lede={
        fa
          ? 'ستون‌ها را روشن یا خاموش کنید؛ نتیجه و کوئری با هم عوض می‌شوند.'
          : 'Toggle columns on and off. The result table and the query change together.'
      }
    >
      <div className="sql-two-col interactive">
        <div>
          <div className="sql-chip-row">
            {optional.map((col) => (
              <button
                type="button"
                key={col}
                className={`sql-chip ${picked.includes(col) ? 'is-active' : ''}`}
                onClick={() => toggle(col)}
              >
                {col}
              </button>
            ))}
          </div>
          <DataTable rows={INITIAL_STUDENTS} columns={columns} label="result" />
        </div>
        <div className="sql-inspector">
          <small>{fa ? 'کوئری زنده‌' : 'LIVE QUERY'}</small>
          <CodeBlock
            lang="sql"
            code={`SELECT ${selectList}\nFROM students;`}
          />
          <p>
            {fa
              ? 'SELECT می‌گوید کدام ستون‌ها را می‌خواهید. FROM می‌گوید از کدام جدول.'
              : 'SELECT names the columns you want. FROM names the table.'}
          </p>
        </div>
      </div>
    </Shell>
  )
}

/* ── Slide 4: WHERE filters rows ── */
export function SqlSlide4() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const filters = [
    { id: 'all', label: fa ? 'همه' : 'all', where: null, test: () => true },
    {
      id: 'tehran',
      label: "city = 'Tehran'",
      where: "city = 'Tehran'",
      test: (r) => r.city === 'Tehran',
    },
    {
      id: 'score',
      label: 'score >= 80',
      where: 'score >= 80',
      test: (r) => r.score >= 80,
    },
    {
      id: 'both',
      label: fa ? 'هر دو' : 'both',
      where: "city = 'Tehran' AND score >= 80",
      test: (r) => r.city === 'Tehran' && r.score >= 80,
    },
  ]
  const [filterId, setFilterId] = useState('tehran')
  const filter = filters.find((f) => f.id === filterId) || filters[0]
  const matchIds = INITIAL_STUDENTS.filter(filter.test).map((r) => r.id)
  const query = filter.where
    ? `SELECT *\nFROM students\nWHERE ${filter.where};`
    : `SELECT *\nFROM students;`

  return (
    <Shell
      title={fa ? 'WHERE سطرها را فیلتر می‌کند' : 'WHERE Filters Rows'}
      kicker={fa ? 'شرایط' : 'Conditions'}
      lede={
        fa
          ? 'یک شرط انتخاب کنید؛ سطرهای مطابق روشن می‌مانند و بقیه کم‌رنگ می‌شوند.'
          : 'Pick a condition. Matching rows stay lit; the rest dim out.'
      }
    >
      <div className="sql-two-col interactive">
        <div>
          <div className="sql-chip-row">
            {filters.map((f) => (
              <button
                type="button"
                key={f.id}
                className={`sql-chip ${filterId === f.id ? 'is-active' : ''}`}
                onClick={() => setFilterId(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <DataTable
            rows={INITIAL_STUDENTS}
            highlightRows={matchIds}
            dimUnmatched
            label="students"
          />
        </div>
        <div className="sql-inspector">
          <small>{fa ? 'کوئری زنده‌' : 'LIVE QUERY'}</small>
          <CodeBlock lang="sql" code={query} />
          <p>
            {fa
              ? `${matchIds.length} سطر با شرط جور است.`
              : `${matchIds.length} row(s) match the condition.`}
          </p>
        </div>
      </div>
    </Shell>
  )
}

/* ── Slide 5: INSERT adds a row ── */
export function SqlSlide5() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [rows, setRows] = useState(INITIAL_STUDENTS)
  const [name, setName] = useState('Sara')
  const [city, setCity] = useState('Mashhad')
  const [flash, setFlash] = useState([])
  const nextId = Math.max(...rows.map((r) => r.id)) + 1

  const insert = () => {
    const safeName = name.trim() || 'Guest'
    const safeCity = city.trim() || 'Unknown'
    const newRow = { id: nextId, name: safeName, city: safeCity, score: 70 }
    setRows((prev) => [...prev, newRow])
    setFlash([newRow.id])
    setTimeout(() => setFlash([]), 900)
  }

  const reset = () => {
    setRows(INITIAL_STUDENTS)
    setFlash([])
  }

  return (
    <Shell
      title={fa ? 'INSERT یک سطر اضافه می‌کند' : 'INSERT Adds a Row'}
      kicker={fa ? 'نوشتن داده' : 'Writing data'}
      lede={
        fa
          ? 'نام و شهر را وارد کنید، Insert بزنید، و سطر تازه را ببینید.'
          : 'Enter a name and city, click Insert, and watch the new row appear.'
      }
    >
      <div className="sql-two-col interactive">
        <div>
          <div className="sql-form-row">
            <label>
              name
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              city
              <input value={city} onChange={(e) => setCity(e.target.value)} />
            </label>
            <button type="button" className="sql-btn sql-btn--ok" onClick={insert}>
              INSERT
            </button>
            <button type="button" className="sql-btn" onClick={reset}>
              {fa ? 'بازنشانی' : 'Reset'}
            </button>
          </div>
          <DataTable rows={rows} flashIds={flash} label="students" />
        </div>
        <div className="sql-inspector">
          <small>{fa ? 'کوئری زنده‌' : 'LIVE QUERY'}</small>
          <CodeBlock
            lang="sql"
            code={`INSERT INTO students (id, name, city, score)\nVALUES (${nextId}, '${(name.trim() || 'Guest').replace(/'/g, "''")}', '${(city.trim() || 'Unknown').replace(/'/g, "''")}', 70);`}
          />
          <p>
            {fa
              ? 'INSERT INTO جدول و VALUES مقدارهای ستون‌ها را مشخص می‌کنند.'
              : 'INSERT INTO names the table. VALUES lists the column values.'}
          </p>
        </div>
      </div>
    </Shell>
  )
}

/* ── Slide 6: UPDATE changes a row ── */
export function SqlSlide6() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [rows, setRows] = useState(INITIAL_STUDENTS)
  const [selectedId, setSelectedId] = useState(2)
  const [city, setCity] = useState('Tabriz')
  const [flash, setFlash] = useState([])
  const selected = rows.find((r) => r.id === selectedId) || rows[0]

  const applyUpdate = () => {
    const safeCity = city.trim() || selected.city
    setRows((prev) =>
      prev.map((r) => (r.id === selectedId ? { ...r, city: safeCity } : r))
    )
    setFlash([selectedId])
    setTimeout(() => setFlash([]), 900)
  }

  const reset = () => {
    setRows(INITIAL_STUDENTS)
    setFlash([])
  }

  return (
    <Shell
      title={fa ? 'UPDATE یک سطر را تغییر می‌دهد' : 'UPDATE Changes a Row'}
      kicker={fa ? 'ویرایش' : 'Editing'}
      lede={
        fa
          ? 'یک دانشجو انتخاب کنید، شهر را عوض کنید، و سلول‌های SET را ببینید.'
          : 'Pick a student, change the city, and watch the SET cells highlight.'
      }
    >
      <div className="sql-two-col interactive">
        <div>
          <div className="sql-form-row">
            <label>
              id
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(Number(e.target.value))}
              >
                {rows.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id} — {r.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              city
              <input value={city} onChange={(e) => setCity(e.target.value)} />
            </label>
            <button type="button" className="sql-btn sql-btn--accent" onClick={applyUpdate}>
              UPDATE
            </button>
            <button type="button" className="sql-btn" onClick={reset}>
              {fa ? 'بازنشانی' : 'Reset'}
            </button>
          </div>
          <DataTable
            rows={rows}
            highlightRows={[selectedId]}
            highlightCols={['city']}
            flashIds={flash}
            label="students"
          />
        </div>
        <div className="sql-inspector">
          <small>{fa ? 'کوئری زنده‌' : 'LIVE QUERY'}</small>
          <CodeBlock
            lang="sql"
            code={`UPDATE students\nSET city = '${(city.trim() || selected.city).replace(/'/g, "''")}'\nWHERE id = ${selectedId};`}
          />
          <p>
            {fa
              ? 'بدون WHERE، UPDATE همهٔ سطرها را عوض می‌کند — همیشه شرط بگذارید.'
              : 'Without WHERE, UPDATE changes every row — always include a condition.'}
          </p>
        </div>
      </div>
    </Shell>
  )
}

/* ── Slide 7: DELETE removes a row ── */
export function SqlSlide7() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [rows, setRows] = useState(INITIAL_STUDENTS)
  const [selectedId, setSelectedId] = useState(4)
  const [danger, setDanger] = useState(false)

  const remove = () => {
    if (danger) {
      setRows([])
      return
    }
    setRows((prev) => prev.filter((r) => r.id !== selectedId))
  }

  const reset = () => {
    setRows(INITIAL_STUDENTS)
    setDanger(false)
  }

  const query = danger
    ? `-- DANGER: no WHERE!\nDELETE FROM students;`
    : `DELETE FROM students\nWHERE id = ${selectedId};`

  return (
    <Shell
      title={fa ? 'DELETE یک سطر را حذف می‌کند' : 'DELETE Removes a Row'}
      kicker={fa ? 'حذف' : 'Removal'}
      lede={
        fa
          ? 'با WHERE یک سطر را حذف کنید. بدون WHERE همهٔ جدول پاک می‌شود.'
          : 'Delete with WHERE to remove one row. Without WHERE, the whole table vanishes.'
      }
    >
      <div className="sql-two-col interactive">
        <div>
          <div className="sql-form-row">
            <label>
              id
              <select
                value={selectedId}
                onChange={(e) => setSelectedId(Number(e.target.value))}
                disabled={rows.length === 0 || danger}
              >
                {INITIAL_STUDENTS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.id} — {r.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="sql-check">
              <input
                type="checkbox"
                checked={danger}
                onChange={(e) => setDanger(e.target.checked)}
              />
              {fa ? 'بدون WHERE (خطرناک)' : 'No WHERE (dangerous)'}
            </label>
            <button type="button" className="sql-btn sql-btn--danger" onClick={remove}>
              DELETE
            </button>
            <button type="button" className="sql-btn" onClick={reset}>
              {fa ? 'بازنشانی' : 'Reset'}
            </button>
          </div>
          {rows.length === 0 ? (
            <div className="sql-empty">
              {fa ? 'جدول خالی است — همهٔ سطرها حذف شدند.' : 'Table empty — every row was deleted.'}
            </div>
          ) : (
            <DataTable
              rows={rows}
              highlightRows={danger ? rows.map((r) => r.id) : [selectedId]}
              dimUnmatched={!danger}
              label="students"
            />
          )}
        </div>
        <div className={`sql-inspector ${danger ? 'sql-inspector--danger' : ''}`}>
          <small>{fa ? 'کوئری زنده‌' : 'LIVE QUERY'}</small>
          <CodeBlock lang="sql" code={query} />
          <p>
            {danger
              ? fa
                ? 'خطر! بدون WHERE، DELETE همهٔ سطرها را حذف می‌کند.'
                : 'Danger! Without WHERE, DELETE removes every row.'
              : fa
                ? 'WHERE مشخص می‌کند کدام سطر حذف شود.'
                : 'WHERE decides which row is removed.'}
          </p>
        </div>
      </div>
    </Shell>
  )
}

/* ── Slide 8: Keys connect tables ── */
export function SqlSlide8() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [activeId, setActiveId] = useState(1)
  const linked = ENROLLMENTS.filter((e) => e.student_id === activeId)

  return (
    <Shell
      title={fa ? 'کلیدها جدول‌ها را وصل می‌کنند' : 'Keys Connect Tables'}
      kicker={fa ? 'کلید اصلی و خارجی' : 'Primary & foreign keys'}
      lede={
        fa
          ? 'id کلید اصلی است. student_id در جدول دیگر به همان مقدار اشاره می‌کند.'
          : 'id is the primary key. student_id in another table points back to that same value.'
      }
    >
      <div className="sql-keys interactive">
        <DataTable
          rows={INITIAL_STUDENTS}
          highlightRows={[activeId]}
          highlightCols={['id']}
          onCellClick={(rowId) => setActiveId(rowId)}
          label="students · PRIMARY KEY = id"
        />
        <div className="sql-keys__bridge" aria-hidden="true">
          <span>PK</span>
          <i />
          <span>FK</span>
        </div>
        <div className="sql-table-wrap">
          <div className="sql-table-label">enrollments · FOREIGN KEY = student_id</div>
          <table className="sql-table">
            <thead>
              <tr>
                <th className="is-hl-col">student_id</th>
                <th>course</th>
              </tr>
            </thead>
            <tbody>
              {ENROLLMENTS.map((e) => (
                <tr
                  key={`${e.student_id}-${e.course}`}
                  className={e.student_id === activeId ? 'is-match' : 'is-dim'}
                >
                  <td className="is-hl-col">{e.student_id}</td>
                  <td>{e.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="sql-inspector sql-inspector--inline">
        <p>
          {fa
            ? `دانشجوی ${activeId}: ${linked.length ? linked.map((e) => e.course).join('، ') : 'بدون ثبت‌نام'}`
            : `Student ${activeId}: ${linked.length ? linked.map((e) => e.course).join(', ') : 'no enrollments'}`}
        </p>
        <CodeBlock
          lang="sql"
          code={`-- students.id  →  enrollments.student_id\nSELECT * FROM enrollments\nWHERE student_id = ${activeId};`}
        />
      </div>
    </Shell>
  )
}

/* ── Slide 9: JOIN combines tables ── */
export function SqlSlide9() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState('inner')

  const innerRows = ENROLLMENTS.map((e) => {
    const s = INITIAL_STUDENTS.find((st) => st.id === e.student_id)
    return { id: `${e.student_id}-${e.course}`, name: s.name, course: e.course, student_id: e.student_id }
  })

  const leftRows = INITIAL_STUDENTS.flatMap((s) => {
    const courses = ENROLLMENTS.filter((e) => e.student_id === s.id)
    if (courses.length === 0) {
      return [{ id: `${s.id}-null`, name: s.name, course: 'NULL', student_id: s.id }]
    }
    return courses.map((e) => ({
      id: `${s.id}-${e.course}`,
      name: s.name,
      course: e.course,
      student_id: s.id,
    }))
  })

  const result = mode === 'inner' ? innerRows : leftRows
  const matchedStudentIds = new Set(ENROLLMENTS.map((e) => e.student_id))

  const query =
    mode === 'inner'
      ? `SELECT students.name, enrollments.course\nFROM students\nINNER JOIN enrollments\n  ON students.id = enrollments.student_id;`
      : `SELECT students.name, enrollments.course\nFROM students\nLEFT JOIN enrollments\n  ON students.id = enrollments.student_id;`

  return (
    <Shell
      title={fa ? 'JOIN جدول‌ها را ترکیب می‌کند' : 'JOIN Combines Tables'}
      kicker={fa ? 'اتصال' : 'Combining tables'}
      lede={
        fa
          ? 'INNER فقط سطرهای جور را نگه می‌دارد. LEFT همهٔ سطرهای چپ را نگه می‌دارد.'
          : 'INNER keeps only matching rows. LEFT keeps every row from the left table.'
      }
      className="sql-act--join"
    >
      <div className="sql-chip-row interactive">
        <button
          type="button"
          className={`sql-chip ${mode === 'inner' ? 'is-active' : ''}`}
          onClick={() => setMode('inner')}
        >
          INNER JOIN
        </button>
        <button
          type="button"
          className={`sql-chip ${mode === 'left' ? 'is-active' : ''}`}
          onClick={() => setMode('left')}
        >
          LEFT JOIN
        </button>
      </div>
      <div className="sql-join-scene">
        <DataTable
          rows={INITIAL_STUDENTS}
          columns={['id', 'name']}
          highlightRows={
            mode === 'inner'
              ? [...matchedStudentIds]
              : INITIAL_STUDENTS.map((s) => s.id)
          }
          dimUnmatched={mode === 'inner'}
          label="students"
        />
        <div className="sql-join-lines" aria-hidden="true">
          {INITIAL_STUDENTS.map((s) => {
            const has = matchedStudentIds.has(s.id)
            const show = mode === 'left' || has
            return (
              <div
                key={s.id}
                className={`sql-join-line ${show ? 'is-on' : ''} ${has ? 'is-match' : 'is-null'}`}
              />
            )
          })}
        </div>
        <div className="sql-table-wrap">
          <div className="sql-table-label">enrollments</div>
          <table className="sql-table">
            <thead>
              <tr>
                <th>student_id</th>
                <th>course</th>
              </tr>
            </thead>
            <tbody>
              {ENROLLMENTS.map((e) => (
                <tr key={`${e.student_id}-${e.course}`} className="is-match">
                  <td>{e.student_id}</td>
                  <td>{e.course}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <DataTable
          rows={result}
          columns={['name', 'course']}
          label={fa ? 'نتیجه' : 'result'}
        />
      </div>
      <div className="sql-inspector sql-inspector--inline">
        <CodeBlock lang="sql" code={query} />
      </div>
    </Shell>
  )
}

/* ── Slide 10: Capstone ── */
const QUIZ = [
  {
    q: ['Which verb reads rows?', 'کدام فعل سطرها را می‌خواند؟'],
    options: ['SELECT', 'INSERT', 'DELETE'],
    answer: 0,
  },
  {
    q: ['Which verb adds a row?', 'کدام فعل یک سطر اضافه می‌کند؟'],
    options: ['UPDATE', 'INSERT', 'JOIN'],
    answer: 1,
  },
  {
    q: ['Which JOIN keeps unmatched left rows?', 'کدام JOIN سطرهای چپ بدون جفت را نگه می‌دارد؟'],
    options: ['INNER JOIN', 'LEFT JOIN', 'DELETE'],
    answer: 1,
  },
  {
    q: ['What avoids wiping every row?', 'چه چیزی از پاک شدن همهٔ سطرها جلوگیری می‌کند؟'],
    options: ['SELECT *', 'WHERE id = …', 'FROM students'],
    answer: 1,
  },
]

export function SqlSlide10() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [answers, setAnswers] = useState({})

  return (
    <Shell
      title={fa ? 'تمرین نهایی SQL' : 'SQL Capstone'}
      kicker={fa ? 'پایان پردهٔ IX' : 'Act IX finale'}
      lede={
        fa
          ? 'چهار سؤال دانش را جواب دهید، سپس چهار کوئری بنویسید.'
          : 'Answer four knowledge checks, then write the four practice queries.'
      }
      className="sql-act--capstone"
    >
      <div className="sql-quiz interactive">
        {QUIZ.map((item, i) => {
          const chosen = answers[i]
          return (
            <div className="sql-quiz__card" key={item.options.join('-')}>
              <small>{String(i + 1).padStart(2, '0')}</small>
              <strong>{item.q[fa ? 1 : 0]}</strong>
              <div>
                {item.options.map((opt, oi) => {
                  const selected = chosen === oi
                  const correct = chosen !== undefined && oi === item.answer
                  const wrong = selected && oi !== item.answer
                  return (
                    <button
                      type="button"
                      key={opt}
                      className={[
                        selected ? 'is-selected' : '',
                        correct ? 'is-correct' : '',
                        wrong ? 'is-wrong' : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      onClick={() => setAnswers((prev) => ({ ...prev, [i]: oi }))}
                    >
                      {opt}
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
      <div className="sql-task">
        <strong>{fa ? 'تکلیف:' : 'Task:'}</strong>{' '}
        {fa
          ? '۱) همهٔ نام‌ها را SELECT کنید  ۲) دانشجویان تهران را فیلتر کنید  ۳) یک سطر INSERT کنید  ۴) students را به enrollments با INNER JOIN وصل کنید.'
          : '1) SELECT all names  2) Filter Tehran students  3) INSERT one row  4) INNER JOIN students to enrollments.'}
      </div>
      <a
        className="sql-btn sql-btn--ok interactive"
        href="/playground/sql"
        onClick={(e) => {
          e.preventDefault()
          window.history.pushState({}, '', '/playground/sql')
          window.dispatchEvent(new PopStateEvent('popstate'))
        }}
      >
        {fa ? 'باز کردن زمین بازی SQL' : 'Open SQL Playground'}
      </a>
    </Shell>
  )
}
