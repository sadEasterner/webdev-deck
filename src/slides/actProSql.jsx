import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

// Pro SQL — professional SQL deck. Each topic from the syllabus has an interactive visual.
// Diagrams stay LTR so tables, plans, and SQL keep their reading order in Persian.

function tx(fa, en, faText) {
  return fa ? faText : en
}

function Frame({ kicker, title, lede, children }) {
  return (
    <div className="slide ps-slide">
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  )
}

function Modes({ items, active, onPick }) {
  return (
    <div className="ps-modes" role="tablist">
      {items.map((item, i) => (
        <button
          type="button"
          key={item}
          role="tab"
          aria-selected={active === i}
          className={active === i ? 'is-active' : ''}
          onClick={() => onPick(i)}
        >
          {item}
        </button>
      ))}
    </div>
  )
}

function Points({ items }) {
  return (
    <ul className="ps-points">
      {items.map((item) => (
        <li key={item}>
          <span aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}

function MiniTable({ name, cols, rows, markCols = [] }) {
  return (
    <div className="ps-mini" dir="ltr">
      <div className="ps-mini__name">{name}</div>
      <table>
        <thead>
          <tr>
            {cols.map((col) => (
              <th key={col} className={markCols.includes(col) ? 'is-mark' : ''}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j} className={markCols.includes(cols[j]) ? 'is-mark' : ''}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const TOPICS = [
  { n: 2, en: 'Normalization', fa: 'نرمال‌سازی' },
  { n: 3, en: 'Keys & Constraints', fa: 'کلید و محدودیت' },
  { n: 4, en: 'Data Types', fa: 'نوع داده' },
  { n: 5, en: 'B-tree Index', fa: 'ایندکس B-tree' },
  { n: 6, en: 'Index Design', fa: 'طراحی ایندکس' },
  { n: 7, en: 'Statistics', fa: 'آمار' },
  { n: 8, en: 'Query Shape', fa: 'شکل کوئری' },
  { n: 9, en: 'Join Algorithms', fa: 'الگوریتم JOIN' },
  { n: 10, en: 'Parameter Sniffing', fa: 'بو کشیدن پارامتر' },
  { n: 11, en: 'Transaction Log', fa: 'لاگ تراکنش' },
  { n: 12, en: 'Locks & Deadlocks', fa: 'قفل و بن‌بست' },
  { n: 13, en: 'Blocking', fa: 'مسدود شدن' },
  { n: 14, en: 'Isolation Levels', fa: 'سطح انزوا' },
  { n: 15, en: 'Row Versions', fa: 'نسخهٔ سطر' },
  { n: 16, en: 'Views, Procedures, Functions', fa: 'ویو، پروسیجر، تابع' },
  { n: 17, en: 'Maintenance', fa: 'نگهداری' },
  { n: 18, en: 'Scale & Partitioning', fa: 'مقیاس و بخش‌بندی' },
  { n: 19, en: 'Backup & Restore', fa: 'پشتیبان و بازیابی' },
  { n: 20, en: 'HA Architectures', fa: 'معماری دسترس‌پذیری' },
  { n: 21, en: 'Security', fa: 'امنیت' },
  { n: 22, en: 'EF Core', fa: 'EF Core' },
]

function MapSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Frame
      kicker={tx(fa, 'Pro SQL · Map', 'SQL حرفه‌ای · نقشه')}
      title={tx(fa, 'What a SQL expert is expected to know', 'آنچه از متخصص SQL انتظار می‌رود')}
      lede={tx(
        fa,
        'Types, B-trees, statistics, joins, the log, locking, versions, maintenance, high availability, and security. Click a topic.',
        'نوع داده، B-tree، آمار، JOIN، لاگ، قفل، نسخهٔ سطر، نگهداری، دسترس‌پذیری و امنیت. روی موضوع بزنید.',
      )}
    >
      <div className="ps-map">
        {TOPICS.map((topic) => (
          <button
            type="button"
            key={topic.n}
            className="ps-map__card"
            onClick={() => {
              window.location.hash = `#/${topic.n}`
            }}
          >
            <span className="ps-map__n">{String(topic.n - 1).padStart(2, '0')}</span>
            <strong>{fa ? topic.fa : topic.en}</strong>
          </button>
        ))}
      </div>
    </Frame>
  )
}

const NF = [
  {
    en: 'Messy',
    fa: 'به‌هم‌ریخته',
    note: [
      'One cell holds many items. You cannot search, count, or constrain a single product.',
      'یک خانه چند کالا دارد. نمی‌شود یک کالا را جست‌وجو، شمارش یا محدود کرد.',
    ],
    tables: [
      {
        name: 'orders',
        cols: ['id', 'customer', 'city', 'items'],
        rows: [
          ['7', 'Ada', 'Tehran', 'Keyboard, Mouse'],
          ['8', 'Ada', 'Tehran', 'Monitor'],
        ],
        mark: ['items'],
      },
    ],
    code: `-- repeating list inside one column
-- cannot: WHERE item = 'Mouse'`,
  },
  {
    en: '1NF',
    fa: 'فرم ۱',
    note: [
      'Every value is atomic: one item per row. Customer and city still repeat on every line.',
      'هر مقدار تجزیه‌ناپذیر است: هر سطر یک کالا. نام و شهر مشتری هنوز در هر سطر تکرار می‌شود.',
    ],
    tables: [
      {
        name: 'orders',
        cols: ['id', 'customer', 'city', 'item', 'qty'],
        rows: [
          ['7', 'Ada', 'Tehran', 'Keyboard', '1'],
          ['7', 'Ada', 'Tehran', 'Mouse', '2'],
          ['8', 'Ada', 'Tehran', 'Monitor', '1'],
        ],
        mark: ['customer', 'city'],
      },
    ],
    code: `-- atomic columns
-- customer + city still copied on every item row`,
  },
  {
    en: '2NF',
    fa: 'فرم ۲',
    note: [
      'Item facts no longer depend on only part of the key. An order’s customer lives once.',
      'اطلاعات کالا دیگر فقط به بخشی از کلید وابسته نیست. مشتریِ سفارش یک‌بار ذخیره می‌شود.',
    ],
    tables: [
      {
        name: 'orders',
        cols: ['id', 'customer', 'city'],
        rows: [
          ['7', 'Ada', 'Tehran'],
          ['8', 'Ada', 'Tehran'],
        ],
        mark: ['customer', 'city'],
      },
      {
        name: 'order_items',
        cols: ['order_id', 'item', 'qty'],
        rows: [
          ['7', 'Keyboard', '1'],
          ['7', 'Mouse', '2'],
          ['8', 'Monitor', '1'],
        ],
      },
    ],
    code: `-- customer depends on order_id, not on (order_id, item)
-- so it leaves the item rows`,
  },
  {
    en: '3NF',
    fa: 'فرم ۳',
    note: [
      'City depends on the customer, not on the order. Change Ada’s city once.',
      'شهر به مشتری وابسته است، نه به سفارش. شهر Ada را یک‌بار عوض می‌کنید.',
    ],
    tables: [
      {
        name: 'customers',
        cols: ['id', 'name', 'city'],
        rows: [['1', 'Ada', 'Tehran']],
        mark: ['city'],
      },
      {
        name: 'orders',
        cols: ['id', 'customer_id'],
        rows: [
          ['7', '1'],
          ['8', '1'],
        ],
      },
      {
        name: 'order_items',
        cols: ['order_id', 'item', 'qty'],
        rows: [
          ['7', 'Keyboard', '1'],
          ['7', 'Mouse', '2'],
          ['8', 'Monitor', '1'],
        ],
      },
    ],
    code: `-- city depends on customer, not on order
UPDATE customers SET city = 'Shiraz' WHERE id = 1;`,
  },
]

function NormalizationSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [level, setLevel] = useState(3)
  const step = NF[level]
  return (
    <Frame
      kicker={tx(fa, 'Design · Normalization', 'طراحی · نرمال‌سازی')}
      title={tx(fa, 'One fact, one place', 'هر واقعیت، یک‌جا')}
      lede={tx(
        fa,
        'Normalization removes repeated facts so an update cannot disagree with itself. Step through the same order.',
        'نرمال‌سازی واقعیت تکراری را برمی‌دارد تا یک به‌روزرسانی با خودش تناقض نداشته باشد. همان سفارش را قدم‌به‌قدم ببینید.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes items={NF.map((s) => (fa ? s.fa : s.en))} active={level} onPick={setLevel} />
          <div className="ps-tables">
            {step.tables.map((table) => (
              <MiniTable
                key={table.name}
                name={table.name}
                cols={table.cols}
                rows={table.rows}
                markCols={table.mark || []}
              />
            ))}
          </div>
        </div>
        <div className="ps-side">
          <p className="ps-callout">{fa ? step.note[1] : step.note[0]}</p>
          <Points
            items={
              [
                fa
                  ? ['ناهنجاری به‌روزرسانی: شهر Ada را در یک سطر عوض می‌کنید و در سطر دیگر فراموش می‌کنید.', 'ناهنجاری درج: مشتری بدون سفارش جا نمی‌شود، چون سطر فقط با کالا ساخته می‌شود.', 'ناهنجاری حذف: پاک کردن تنها سفارش Ada، شهرش را هم پاک می‌کند.', 'جست‌وجوی یک کالا ممکن نیست؛ مقدار داخل فهرست است.']
                  : ['Update anomaly: change Ada’s city in one row and forget the other.', 'Insert anomaly: a customer with no order has nowhere to live. A row only exists with an item.', 'Delete anomaly: deleting Ada’s only order deletes her city too.', 'You cannot seek one product. The value is buried in a list.'],
                fa
                  ? ['۱NF: هر خانه یک مقدار. حالا WHERE item = N\'Mouse\' ممکن است.', 'نام و شهر هنوز به سفارش وابسته‌اند و روی هر کالای همان سفارش کپی شده‌اند.', 'تغییر شهر هنوز چند سطر را لمس می‌کند.', 'این فرم برای ایندکس خوب است، برای یک منبع حقیقت نه.']
                  : ['1NF: one value per cell. WHERE item = N\'Mouse\' is now possible.', 'Name and city still belong to the order and are copied onto every item of that order.', 'Changing the city still touches many rows.', 'This shape can be indexed. It is not yet one source of truth.'],
                fa
                  ? ['کلید (order_id, item) است. مشتری فقط به order_id وابسته است، پس باید از سطر کالا بیرون برود.', 'این همان ۲NF است: وابستگی به بخشی از کلید ممنوع.', 'شهر هنوز به مشتری وابسته است نه به سفارش؛ ۳NF مانده.', 'JOIN بین orders و order_items جایگزین تکرار شده.']
                  : ['The key is (order_id, item). The customer depends only on order_id, so it must leave the item row.', 'That is 2NF: no dependency on part of the key.', 'City still depends on the customer, not the order. 3NF is left.', 'A join between orders and order_items replaces the repetition.'],
                fa
                  ? ['شهر فقط به مشتری وابسته است. یک UPDATE یک سطر را عوض می‌کند.', '۳NF وابستگی بین ستون‌های غیرکلید را هم برمی‌دارد.', 'بیش از این نرمال کردن (مثلاً جدا کردن شهر در جدول خودش) فقط وقتی می‌ارزد که شهر ویژگی خودش را داشته باشد.', 'ایندکس را بعد از این شکل بسازید: روی customer_id و روی (order_id, item).']
                  : ['City depends only on the customer. One UPDATE changes one row.', '3NF also removes dependencies between non-key columns.', 'Going further (a cities table) pays off only when a city has attributes of its own.', 'Index after this shape exists: on customer_id, and on (order_id, item).'],
              ][level]
            }
          />
          <CodeBlock lang="sql" code={step.code} />
        </div>
      </div>
    </Frame>
  )
}

const CONSTRAINTS = [
  {
    id: 'pk',
    en: 'Primary key',
    fa: 'کلید اصلی',
    field: 'customers.id',
    note: [
      'Identifies one row. Unique and never null. Every table that other tables point at needs one.',
      'یک سطر را مشخص می‌کند. یکتا است و خالی نمی‌ماند. هر جدولی که بقیه به آن اشاره می‌کنند یکی لازم دارد.',
    ],
  },
  {
    id: 'fk',
    en: 'Foreign key',
    fa: 'کلید خارجی',
    field: 'orders.customer_id',
    note: [
      'A value here must already exist in customers.id. The database refuses orphan orders.',
      'مقدار این‌جا باید از قبل در customers.id باشد. پایگاه‌داده سفارش بی‌صاحب را نمی‌پذیرد.',
    ],
  },
  {
    id: 'uq',
    en: 'Unique',
    fa: 'یکتا',
    field: 'customers.email',
    note: [
      'Two customers cannot share an email. Unlike a primary key, a unique column may be null (once, in most engines).',
      'دو مشتری نمی‌توانند یک ایمیل داشته باشند. بر خلاف کلید اصلی، ستون یکتا در بیشتر موتورها می‌تواند یک‌بار خالی باشد.',
    ],
  },
  {
    id: 'nn',
    en: 'Not null',
    fa: 'اجباری',
    field: 'customers.name',
    note: [
      'The column must have a value. Null means unknown, not an empty string.',
      'ستون باید مقدار داشته باشد. Null یعنی ناشناخته، نه رشتهٔ خالی.',
    ],
  },
  {
    id: 'ck',
    en: 'Check',
    fa: 'بررسی',
    field: 'orders.total',
    note: [
      'A rule on the value itself: total must be greater than zero.',
      'قانون روی خود مقدار: جمع سفارش باید بزرگ‌تر از صفر باشد.',
    ],
  },
]

function KeysSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const item = CONSTRAINTS[active]
  const on = (id) => (item.id === id ? ' is-on' : '')
  return (
    <Frame
      kicker={tx(fa, 'Design · Constraints', 'طراحی · محدودیت‌ها')}
      title={tx(fa, 'The database enforces the rules', 'پایگاه‌داده قانون را اجرا می‌کند')}
      lede={tx(
        fa,
        'Application checks can be skipped. A constraint cannot. Click each rule to see which column it guards.',
        'بررسی داخل برنامه را می‌شود دور زد. محدودیت را نه. روی هر قانون بزنید تا ستونی را که نگهبانی می‌کند ببینید.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes items={CONSTRAINTS.map((c) => (fa ? c.fa : c.en))} active={active} onPick={setActive} />
          <div className="ps-rel" dir="ltr">
            <div className={`ps-entity${on('pk')}${on('uq')}${on('nn')}`}>
              <header>customers</header>
              <div className={`ps-field${on('pk')}`}>
                <b>id</b>
                <em>PK</em>
              </div>
              <div className={`ps-field${on('nn')}`}>
                <b>name</b>
                <em>NOT NULL</em>
              </div>
              <div className={`ps-field${on('uq')}`}>
                <b>email</b>
                <em>UNIQUE</em>
              </div>
            </div>
            <div className={`ps-rel__link${on('fk')}`}>
              <span>1</span>
              <i />
              <span>many</span>
            </div>
            <div className={`ps-entity${on('fk')}${on('ck')}`}>
              <header>orders</header>
              <div className="ps-field">
                <b>id</b>
                <em>PK</em>
              </div>
              <div className={`ps-field${on('fk')}`}>
                <b>customer_id</b>
                <em>FK</em>
              </div>
              <div className={`ps-field${on('ck')}`}>
                <b>total</b>
                <em>CHECK &gt; 0</em>
              </div>
            </div>
          </div>
        </div>
        <div className="ps-side">
          <p className="ps-kicker-field" dir="ltr">
            {item.field}
          </p>
          <p className="ps-callout">{fa ? item.note[1] : item.note[0]}</p>
          <Points
            items={
              fa
                ? ['در SQL Server کلید اصلی یک ایندکس B-tree خوشه‌ای می‌سازد، مگر اینکه NONCLUSTERED بگویید.', 'UNIQUE هم یک B-tree غیرخوشه‌ای است. محدودیت و ایندکس این‌جا یکی‌اند.', 'کلید خارجی خودش ایندکس نمی‌سازد. روی customer_id جدا ایندکس بگذارید وگرنه حذف مشتری کل orders را می‌گردد.', 'CHECK و NOT NULL درخت نمی‌سازند؛ فقط مقدار را موقع نوشتن رد یا قبول می‌کنند.']
                : ['On SQL Server a primary key builds a clustered B-tree unless you say NONCLUSTERED.', 'UNIQUE is a nonclustered B-tree too. Here the constraint and the index are the same object.', 'A foreign key does not create an index. Index customer_id yourself, or deleting a customer scans all of orders.', 'CHECK and NOT NULL do not build a tree. They only accept or reject a value on write.']
            }
          />
          <CodeBlock
            lang="sql"
            code={`CREATE TABLE customers (
  id    int PRIMARY KEY,
  name  nvarchar(80) NOT NULL,
  email nvarchar(120) UNIQUE
);

CREATE TABLE orders (
  id          int PRIMARY KEY,
  customer_id int NOT NULL
              REFERENCES customers(id),
  total       decimal(10,2) CHECK (total > 0)
);`}
          />
        </div>
      </div>
    </Frame>
  )
}

// A tiny B-tree on customers.id. Root separators decide which leaf page to open.
const BTREE_KEYS = [
  { id: 12, name: 'Ada', page: 0 },
  { id: 28, name: 'Lin', page: 0 },
  { id: 48, name: 'Grace', page: 1 },
  { id: 62, name: 'Ken', page: 1 },
  { id: 81, name: 'Ann', page: 2 },
  { id: 90, name: 'Max', page: 2 },
]
const BTREE_PAGES = [
  { keys: [12, 28], rule: '< 40' },
  { keys: [48, 62], rule: '40–69' },
  { keys: [81, 90], rule: '≥ 70' },
]

function IndexSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  const [target, setTarget] = useState(62)
  const hit = BTREE_KEYS.find((k) => k.id === target)
  const scanning = mode === 3
  const nonclustered = mode === 2
  const pageReads = scanning ? BTREE_PAGES.length : nonclustered ? 3 : 2

  return (
    <Frame
      kicker={tx(fa, 'Speed · B-tree index', 'سرعت · ایندکس B-tree')}
      title={tx(fa, 'An index is a B-tree of sorted keys', 'ایندکس یک درخت B از کلیدهای مرتب است')}
      lede={tx(
        fa,
        'SQL Server stores the index as pages in a balanced tree. A seek reads the root, then one leaf — it does not walk the table. Click a key.',
        'SQL Server ایندکس را به صورت صفحه‌هایی در یک درخت متوازن نگه می‌دارد. Seek ریشه را می‌خواند و بعد فقط یک برگ را؛ جدول را سطر‌به‌سطر نمی‌گردد. روی یک کلید بزنید.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes
            items={
              fa
                ? ['جست‌وجو در درخت', 'خوشه‌ای', 'غیرخوشه‌ای', 'پیمایش']
                : ['B-tree seek', 'Clustered', 'Nonclustered', 'Scan']
            }
            active={mode}
            onPick={setMode}
          />
          <div className="ps-keys" dir="ltr">
            {BTREE_KEYS.map((key) => (
              <button
                type="button"
                key={key.id}
                className={target === key.id ? 'is-active' : ''}
                onClick={() => setTarget(key.id)}
              >
                {key.id}
              </button>
            ))}
          </div>
          <div className={`ps-btree ${scanning ? 'is-scan' : ''}`} dir="ltr">
            <div className="ps-page is-root">
              <span className={hit.page > 0 ? 'is-path' : ''}>40</span>
              <span className={hit.page === 2 ? 'is-path' : ''}>70</span>
            </div>
            <div className="ps-btree__arms" aria-hidden="true">
              <i className={hit.page === 0 && !scanning ? 'is-on' : ''} />
              <i className={hit.page === 1 && !scanning ? 'is-on' : ''} />
              <i className={hit.page === 2 && !scanning ? 'is-on' : ''} />
            </div>
            <div className="ps-btree__leaves">
              {BTREE_PAGES.map((page, i) => (
                <div key={page.rule} className={`ps-page ${!scanning && hit.page === i ? 'is-open' : ''}`}>
                  <small>{page.rule}</small>
                  {page.keys.map((id) => (
                    <span key={id} className={!scanning && id === target ? 'is-hit' : ''}>
                      {id}
                      {mode === 1 ? ` ${BTREE_KEYS.find((k) => k.id === id).name}` : nonclustered ? ' → pk' : ''}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <p className="ps-plan__cost">
            {scanning
              ? tx(
                  fa,
                  `Scan reads all ${BTREE_PAGES.length} leaf pages. The tree is ignored.`,
                  `پیمایش هر ${BTREE_PAGES.length} صفحهٔ برگ را می‌خواند. درخت نادیده گرفته می‌شود.`,
                )
              : nonclustered
                ? tx(
                    fa,
                    `Seek ${target}: root + leaf, then a key lookup into the clustered index for ${hit.name}. ${pageReads} pages.`,
                    `جست‌وجوی ${target}: ریشه + برگ، بعد مراجعه به ایندکس خوشه‌ای برای ${hit.name}. ${pageReads} صفحه.`,
                  )
                : tx(
                    fa,
                    `Seek ${target}: compare with 40 and 70, open one leaf, stop. ${pageReads} pages — the same for a million rows if the tree stays balanced.`,
                    `جست‌وجوی ${target}: با ۴۰ و ۷۰ مقایسه می‌شود، یک برگ باز می‌شود و تمام. ${pageReads} صفحه — برای یک میلیون سطر هم همین است، اگر درخت متوازن بماند.`,
                  )}
          </p>
        </div>
        <div className="ps-side">
          <Points
            items={
              mode === 1
                ? fa
                  ? ['ایندکس خوشه‌ای خود جدول است، مرتب‌شده روی کلید. در SQL Server کلید اصلی معمولاً همین است.', 'برگ، کل سطر را دارد: id و name. مراجعهٔ دوم لازم نیست.', 'جدول فقط یک ایندکس خوشه‌ای دارد، چون سطر یک‌بار روی دیسک می‌نشیند.']
                  : ['The clustered index is the table, sorted by the key. In SQL Server the primary key usually is this index.', 'The leaf holds the whole row: id and name. No second lookup.', 'A table has one clustered index, because the row is stored once.']
                : mode === 2
                  ? fa
                    ? ['ایندکس غیرخوشه‌ای یک درخت جداست. برگ فقط کلید ایندکس و کلید خوشه‌ای را دارد.', 'اگر ستون‌های SELECT در برگ نباشد، موتور یک Key Lookup می‌زند.', 'INCLUDE ستون اضافه را در برگ می‌گذارد تا همان Lookup حذف شود.']
                    : ['A nonclustered index is a second tree. The leaf stores the index key plus the clustering key.', 'If SELECT needs a column that is not in the leaf, the engine does a Key Lookup.', 'INCLUDE puts extra columns in the leaf so that lookup goes away.']
                  : mode === 3
                    ? fa
                      ? ['تابع روی ستون (YEAR، LOWER) ترتیب کلید را خراب می‌کند؛ Seek ممکن نیست.', 'اگر شرط روی ستون دوم یک ایندکس مرکب باشد و ستون اول نباشد، درخت از ریشه قابل‌پیمایش نیست.', 'وقتی تقریباً همهٔ سطرها لازم باشند، خود موتور Scan را ارزان‌تر می‌داند.']
                      : ['A function on the column (YEAR, LOWER) destroys key order, so a seek is impossible.', 'A predicate on the second column of a composite index, without the first, cannot walk from the root.', 'When almost every row qualifies, the engine itself decides a scan is cheaper.']
                    : fa
                      ? ['هر گره یک صفحهٔ ۸ کیلوبایتی است. کلیدها داخل صفحه مرتب‌اند و به صفحهٔ فرزند اشاره می‌کنند.', 'درخت متوازن است: همهٔ برگ‌ها در یک عمق‌اند، پس ارتفاع با تعداد سطر خیلی آهسته رشد می‌کند.', 'INSERT و UPDATE باید درخت را مرتب نگه دارند؛ صفحهٔ پر، نصف می‌شود. به همین خاطر نوشتن کمی کندتر است.', 'ارتفاع ۳ یعنی هر جست‌وجو حدود ۳ خواندن صفحه است، نه یک میلیون.']
                      : ['Each node is an 8 KB page. Keys inside the page are sorted and point at a child page.', 'The tree is balanced: every leaf sits at the same depth, so height grows very slowly with row count.', 'INSERT and UPDATE must keep that order. A full page is split in half, which is why writes get a little slower.', 'Height 3 means about 3 page reads per seek, not one read per row.']
            }
          />
          <CodeBlock
            lang="sql"
            code={
              mode === 1
                ? `-- clustered: the table is stored in this order
CREATE CLUSTERED INDEX ix_customers_id
  ON customers(id);

-- SQL Server does this for PRIMARY KEY
-- unless you mark it NONCLUSTERED`
                : mode === 2
                  ? `CREATE NONCLUSTERED INDEX ix_customers_city
  ON customers(city)
  INCLUDE (name);
-- leaf: city, name, and the clustering key (id)
-- SELECT name WHERE city = N'Tehran'
--    → Index Seek, no Key Lookup`
                  : `-- seek walks the B-tree on id
SELECT name
FROM customers
WHERE id = 62;

-- cannot seek: the key is id, not YEAR(id)
-- and a function hides the raw key order`
            }
          />
        </div>
      </div>
    </Frame>
  )
}

function QuerySlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [which, setWhich] = useState(1)
  const slow = which === 0
  return (
    <Frame
      kicker={tx(fa, 'Speed · Query shape', 'سرعت · شکل کوئری')}
      title={tx(fa, 'The same answer, different cost', 'همان جواب، هزینهٔ متفاوت')}
      lede={tx(
        fa,
        'Most slow queries ask for too much, hide the column inside a function, or join before they filter.',
        'بیشتر کوئری‌های کند یا دادهٔ اضافه می‌خواهند، یا ستون را داخل تابع پنهان می‌کنند، یا پیش از فیلتر JOIN می‌زنند.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes items={fa ? ['کند', 'سریع'] : ['Slow', 'Fast']} active={which} onPick={setWhich} />
          <div className="ps-meter" dir="ltr">
            <div className="ps-meter__label">{slow ? 'logical reads  148,200' : 'logical reads  42'}</div>
            <div className="ps-meter__track">
              <div className={`ps-meter__bar ${slow ? 'is-bad' : 'is-good'}`} style={{ width: slow ? '92%' : '8%' }} />
            </div>
            <ul className="ps-tags">
              {(slow
                ? ['SELECT *', 'YEAR(order_date)', 'join then filter']
                : ['only 3 columns', 'range on order_date', 'filter then join']
              ).map((tag) => (
                <li key={tag} className={slow ? 'is-bad' : 'is-good'}>
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ps-side">
          <CodeBlock
            lang="sql"
            label={slow ? 'slow' : 'fast'}
            code={
              slow
                ? `SELECT *
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE YEAR(o.order_date) = 2026;`
                : `SELECT o.id, o.total, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.order_date >= '2026-01-01'
  AND o.order_date <  '2027-01-01';`
            }
          />
          <Points
            items={
              slow
                ? fa
                  ? ['ایندکس روی order_date کلید را به ترتیب خود تاریخ نگه می‌دارد، نه به ترتیب YEAR(order_date).', 'موتور نمی‌تواند از ریشهٔ B-tree به «سال ۲۰۲۶» بپرد، پس برگ‌ها را پیمایش می‌کند.', 'SELECT * ستون‌هایی را می‌خواهد که در برگ ایندکس نیستند و Key Lookup به هر سطر اضافه می‌شود.', 'JOIN پیش از فیلتر، سطرهای سال‌های دیگر را هم به customers وصل می‌کند.']
                  : ['An index on order_date stores keys in date order, not in YEAR(order_date) order.', 'The engine cannot jump from the B-tree root to “year 2026”, so it scans the leaves.', 'SELECT * asks for columns that are not in the leaf, so every hit pays a Key Lookup.', 'Joining before the filter also joins rows from the other years.']
                : fa
                  ? ['بازهٔ >= و < همان ترتیب کلید است. Seek از اولین روز ۲۰۲۶ شروع می‌شود و تا قبل از ۲۰۲۷ برگ‌ها را می‌خواند.', 'فقط سه ستون لازم است. اگر در INCLUDE باشند، Lookup حذف می‌شود.', 'اول سفارش‌های همان سال محدود می‌شوند، بعد به مشتری وصل می‌شوند.', 'پلن باید Index Seek بگوید. اگر Scan دیدید، ستون پیشوند ایندکس در شرط نیست.']
                  : ['A >= and < range matches key order. The seek starts at the first day of 2026 and reads leaves until 2027.', 'Only three columns are needed. If they are in INCLUDE, the lookup disappears.', 'Orders for that year are reduced first, then joined to customers.', 'The plan should say Index Seek. A scan means the leading index column is missing from the predicate.']
            }
          />
        </div>
      </div>
    </Frame>
  )
}

const DEAD = [
  {
    en: 'Both start',
    fa: 'هر دو شروع می‌کنند',
    t1: 'idle',
    t2: 'idle',
    note: ['Two transactions. Neither holds a lock yet.', 'دو تراکنش. هنوز هیچ‌کدام قفلی ندارد.'],
  },
  {
    en: 'T1 locks order 7',
    fa: 'T1 سفارش ۷ را قفل می‌کند',
    t1: 'holds-order',
    t2: 'idle',
    note: ['T1 takes an exclusive lock on orders row 7 to update it.', 'T1 برای به‌روزرسانی، قفل انحصاری روی سطر ۷ سفارش می‌گیرد.'],
  },
  {
    en: 'T2 locks product 3',
    fa: 'T2 کالای ۳ را قفل می‌کند',
    t1: 'holds-order',
    t2: 'holds-product',
    note: ['T2 takes an exclusive lock on products row 3. Still fine.', 'T2 قفل انحصاری روی سطر ۳ کالا می‌گیرد. هنوز مشکلی نیست.'],
  },
  {
    en: 'Each waits for the other',
    fa: 'هر کدام منتظر دیگری است',
    t1: 'waits-product',
    t2: 'waits-order',
    note: [
      'T1 now needs product 3, T2 needs order 7. Neither can continue. That cycle is a deadlock. The engine kills one.',
      'حالا T1 کالای ۳ را می‌خواهد و T2 سفارش ۷ را. هیچ‌کدام جلو نمی‌روند. این چرخه بن‌بست است. موتور یکی را می‌کُشد.',
    ],
  },
]

function DeadlockSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [step, setStep] = useState(0)
  const frame = DEAD[step]
  return (
    <Frame
      kicker={tx(fa, 'Concurrency · Locks', 'هم‌زمانی · قفل')}
      title={tx(fa, 'A deadlock is a waiting cycle', 'بن‌بست یک چرخهٔ انتظار است')}
      lede={tx(
        fa,
        'A lock protects a row while a transaction changes it. A deadlock is two transactions each holding what the other needs.',
        'قفل تا پایان تغییر، از سطر محافظت می‌کند. بن‌بست وقتی است که دو تراکنش هر کدام چیزی را دارند که دیگری لازم دارد.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes items={DEAD.map((s) => (fa ? s.fa : s.en))} active={step} onPick={setStep} />
          <div className={`ps-lock ps-lock--${frame.t1} ps-lock--b-${frame.t2}`} dir="ltr">
            <div className="ps-lock__tx">
              <b>T1</b>
              <span>
                {frame.t1.startsWith('waits')
                  ? tx(fa, 'waiting', 'منتظر')
                  : frame.t1 === 'idle'
                    ? tx(fa, 'running', 'در حال اجرا')
                    : tx(fa, 'holds orders:7', 'قفل سفارش ۷')}
              </span>
            </div>
            <div className="ps-lock__rows">
              <div className={`ps-lock__row ${frame.t1 !== 'idle' ? 'is-t1' : ''}`}>orders · 7</div>
              <div className={`ps-lock__row ${frame.t2 !== 'idle' ? 'is-t2' : ''}`}>products · 3</div>
              {step === 3 && <div className="ps-lock__cycle">T1 → product 3 → T2 → order 7 → T1</div>}
            </div>
            <div className="ps-lock__tx">
              <b>T2</b>
              <span>
                {frame.t2.startsWith('waits')
                  ? tx(fa, 'waiting', 'منتظر')
                  : frame.t2 === 'idle'
                    ? tx(fa, 'running', 'در حال اجرا')
                    : tx(fa, 'holds products:3', 'قفل کالای ۳')}
              </span>
            </div>
          </div>
        </div>
        <div className="ps-side">
          <p className="ps-callout">{fa ? frame.note[1] : frame.note[0]}</p>
          <Points
            items={
              fa
                ? ['قفل اشتراکی (S) برای خواندن است؛ چند نفر همزمان می‌توانند S داشته باشند.', 'قفل انحصاری (X) برای نوشتن است. X با هر قفل دیگری ناسازگار است، حتی یک S.', 'قفل معمولاً روی کلید ایندکس است، نه روی «اسم جدول». به همین خاطر ایندکس گم‌شده، قفل را درشت‌تر می‌کند.', 'بن‌بست چرخه است: T1 منتظر T2 و T2 منتظر T1. موتور یکی را قربانی می‌کند و خطای 1205 می‌دهد.', 'برنامه باید 1205 را دوباره تلاش کند. ترتیب یکسان جدول‌ها چرخه را از اول نمی‌سازد.']
                : ['A shared lock (S) is for reading. Many transactions can hold S at once.', 'An exclusive lock (X) is for writing. X is incompatible with every other lock, including S.', 'The lock is usually on an index key, not on the table name. A missing index makes that lock coarser.', 'A deadlock is a cycle: T1 waits for T2 and T2 waits for T1. The engine kills one and returns error 1205.', 'The app should retry 1205. Touching tables in one fixed order never builds the cycle.']
            }
          />
          <CodeBlock
            lang="sql"
            code={`BEGIN TRAN;
UPDATE orders   SET total = total + 1 WHERE id = 7;
UPDATE products SET stock = stock - 1 WHERE id = 3;
COMMIT;`}
          />
        </div>
      </div>
    </Frame>
  )
}

const ISO = [
  {
    en: 'Read uncommitted',
    fa: 'خواندن تأییدنشده',
    sees: '80',
    badges: ['dirty'],
    note: [
      'T2 reads T1’s uncommitted balance. If T1 rolls back, T2 saw a value that never existed.',
      'T2 موجودیِ هنوز تأییدنشدهٔ T1 را می‌خواند. اگر T1 برگردد، T2 عددی را دیده که هرگز وجود نداشته.',
    ],
  },
  {
    en: 'Read committed',
    fa: 'خواندن تأییدشده',
    sees: '100',
    badges: ['nonrepeatable'],
    note: [
      'T2 does not see the dirty 80. If T1 commits and T2 reads again, the second read can differ.',
      'T2 عدد کثیف ۸۰ را نمی‌بیند. اگر T1 تأیید کند و T2 دوباره بخواند، خواندن دوم می‌تواند فرق کند.',
    ],
  },
  {
    en: 'Repeatable read',
    fa: 'خواندن تکرارپذیر',
    sees: '100',
    badges: ['phantom'],
    note: [
      'Rows T2 already read stay stable until it commits. A new row inserted by someone else can still appear.',
      'سطرهایی که T2 خوانده تا پایان تراکنش ثابت می‌مانند. سطر تازه‌ای که دیگری درج کند هنوز می‌تواند ظاهر شود.',
    ],
  },
  {
    en: 'Serializable',
    fa: 'سریال‌پذیر',
    sees: '100',
    badges: [],
    note: [
      'Transactions behave as if they ran one after another. Phantoms are blocked. Throughput drops.',
      'تراکنش‌ها طوری رفتار می‌کنند که انگار پشت‌سرهم اجرا شده‌اند. سطر شبح هم مسدود می‌شود. توان عملیاتی کم می‌شود.',
    ],
  },
]

const ANOMALIES = [
  { id: 'dirty', en: 'Dirty read', fa: 'خواندن کثیف' },
  { id: 'nonrepeatable', en: 'Non-repeatable', fa: 'تکرارناپذیر' },
  { id: 'phantom', en: 'Phantom', fa: 'سطر شبح' },
]

function IsolationSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [level, setLevel] = useState(1)
  const item = ISO[level]
  return (
    <Frame
      kicker={tx(fa, 'Concurrency · Isolation', 'هم‌زمانی · سطح انزوا')}
      title={tx(fa, 'What is T2 allowed to see?', 'T2 اجازه دارد چه ببیند؟')}
      lede={tx(
        fa,
        'T1 changes Ada’s balance from 100 to 80 and has not committed. Isolation decides what a second transaction reads.',
        'T1 موجودی Ada را از ۱۰۰ به ۸۰ تغییر داده و هنوز تأیید نکرده. سطح انزوا تصمیم می‌گیرد تراکنش دوم چه بخواند.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes items={ISO.map((s) => (fa ? s.fa : s.en))} active={level} onPick={setLevel} />
          <div className="ps-iso" dir="ltr">
            <div className="ps-iso__tx">
              <b>T1 · open</b>
              <code>UPDATE accounts SET balance = 80</code>
              <em>not committed</em>
            </div>
            <div className="ps-iso__tx is-reader">
              <b>T2 · SELECT</b>
              <strong className="ps-iso__num">{item.sees}</strong>
              <em>
                {item.sees === '80'
                  ? tx(fa, 'saw the uncommitted write', 'نوشتهٔ تأییدنشده را دید')
                  : tx(fa, 'still sees the committed 100', 'همان ۱۰۰ تأییدشده را می‌بیند')}
              </em>
            </div>
            <ul className="ps-badges">
              {ANOMALIES.map((a) => (
                <li key={a.id} className={item.badges.includes(a.id) ? 'is-on' : ''}>
                  {fa ? a.fa : a.en}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="ps-side">
          <p className="ps-callout">{fa ? item.note[1] : item.note[0]}</p>
          <Points
            items={
              [
                fa
                  ? ['هیچ قفلی برای خواندن گرفته نمی‌شود. T2 نسخهٔ کثیف داخل صفحه را می‌بیند.', 'اگر T1 بعداً ROLLBACK کند، آن ۸۰ هرگز تأیید نشده بود.', 'فقط برای گزارش تقریبی که غلط بودنش مهم نیست.']
                  : ['No shared lock is taken for the read. T2 sees the dirty value still on the page.', 'If T1 later rolls back, that 80 was never a committed fact.', 'Only for a rough report where a wrong number is acceptable.'],
                fa
                  ? ['پیش‌فرض SQL Server. T2 صبر می‌کند تا قفل X تمام شود، بعد مقدار تأییدشده را می‌خواند.', 'قفل S بعد از هر SELECT رها می‌شود. خواندن دوم در همان تراکنش می‌تواند عدد دیگری ببیند.', 'نوشتن بین دو خواندن، همان غیرتکرارپذیر است.']
                  : ['SQL Server’s default. T2 waits out the X lock, then reads the committed value.', 'The S lock is released after each SELECT. A second read in the same transaction can see a new number.', 'A write between those two reads is the non-repeatable anomaly.'],
                fa
                  ? ['قفل S تا COMMIT نگه داشته می‌شود، پس T1 نمی‌تواند همان سطر را عوض کند.', 'سطرهایی که هنوز وجود ندارند قفل نمی‌شوند. INSERT یک نفر دیگر در همان بازه، سطر شبح می‌سازد.', 'قفل طولانی‌تر یعنی نویسنده بیشتر معطل می‌ماند.']
                  : ['The S lock is held until COMMIT, so T1 cannot change that same row.', 'Rows that do not exist yet are not locked. Someone else’s INSERT in the same range is a phantom.', 'Holding the lock longer means writers wait longer.'],
                fa
                  ? ['قفل بازه‌ای روی کلیدهای B-tree گذاشته می‌شود تا کسی بین دو کلید سطر تازه درج نکند.', 'نتیجه مثل اجرای پشت‌سرهم است. شبح هم بسته می‌شود.', 'کندترین سطح است. برای موجودی‌ای که نباید دوبار فروخته شود، نه برای هر گزارش.']
                  : ['Range locks sit on the B-tree keys so nobody can insert a row between two keys.', 'The result matches running the transactions one after another. Phantoms are closed too.', 'This is the slowest level. Use it for a balance that must not be sold twice, not for every report.'],
              ][level]
            }
          />
          <CodeBlock
            lang="sql"
            code={`SET TRANSACTION ISOLATION LEVEL
  READ COMMITTED;

BEGIN TRAN;
SELECT balance FROM accounts WHERE id = 1;
COMMIT;`}
          />
        </div>
      </div>
    </Frame>
  )
}

const OBJECTS = [
  {
    en: 'View',
    fa: 'ویو',
    blurb: [
      'A saved SELECT. It does not store rows. Callers query it like a table.',
      'یک SELECT ذخیره‌شده. سطر نگه نمی‌دارد. بقیه مثل جدول از آن می‌پرسند.',
    ],
    code: `CREATE VIEW v_open_orders AS
SELECT o.id, c.name, o.total
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.status = N'open';

SELECT * FROM v_open_orders;`,
  },
  {
    en: 'Procedure',
    fa: 'پروسیجر',
    blurb: [
      'A batch with several statements, parameters, and side effects. It is called, not used inside SELECT.',
      'دسته‌ای از چند دستور، با پارامتر و اثر جانبی. صدا زده می‌شود، داخل SELECT استفاده نمی‌شود.',
    ],
    code: `CREATE PROCEDURE usp_close_order
  @id int
AS
BEGIN
  UPDATE orders
  SET status = N'closed'
  WHERE id = @id;
END;

EXEC usp_close_order @id = 7;`,
  },
  {
    en: 'Function',
    fa: 'تابع',
    blurb: [
      'Returns a value or a table and can sit inside a SELECT. Keep it free of writes.',
      'یک مقدار یا یک جدول برمی‌گرداند و می‌تواند داخل SELECT باشد. نباید چیزی بنویسد.',
    ],
    code: `CREATE FUNCTION dbo.order_tax(@total decimal(10,2))
RETURNS decimal(10,2)
AS
BEGIN
  RETURN @total * 0.09;
END;

SELECT id, dbo.order_tax(total) AS tax
FROM orders;`,
  },
]

function ObjectsSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [active, setActive] = useState(0)
  const item = OBJECTS[active]
  return (
    <Frame
      kicker={tx(fa, 'Objects · What lives in the database', 'اشیاء · چه چیزی داخل پایگاه‌داده می‌ماند')}
      title={tx(fa, 'View, procedure, function', 'ویو، پروسیجر، تابع')}
      lede={tx(
        fa,
        'Three ways to keep SQL next to the data. They are not interchangeable.',
        'سه راه برای نگه داشتن SQL کنار داده. جایگزین هم نیستند.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <div className="ps-objs">
            {OBJECTS.map((obj, i) => (
              <button
                type="button"
                key={obj.en}
                className={`ps-obj${active === i ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <b>{fa ? obj.fa : obj.en}</b>
                <span>{fa ? obj.blurb[1] : obj.blurb[0]}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="ps-side">
          <CodeBlock lang="sql" label={fa ? item.fa : item.en} code={item.code} />
          <Points
            items={
              active === 0
                ? fa
                  ? ['ویو سطر ذخیره نمی‌کند. بهینه‌ساز متنش را در کوئری باز می‌کند و همچنان می‌تواند روی جدول پایه Seek بزند.', 'ویو ایندکس‌دار استثناست: نتیجه در یک B-tree جدا materialize می‌شود و باید SCHEMABINDING داشته باشد.', 'ویو بد، ایندکس بد را مخفی می‌کند. پلن را روی کوئری نهایی ببینید.']
                  : ['A view stores no rows. The optimizer pastes its text into the query and can still seek indexes on the base tables.', 'An indexed view is the exception: the result is materialized in its own B-tree and needs SCHEMABINDING.', 'A view hides a bad index. Read the plan of the final query.']
                : active === 1
                  ? fa
                    ? ['پروسیجر چند دستور، تراکنش و اثر جانبی دارد. داخل SELECT صدا زده نمی‌شود.', 'پارامتر را با نوع درست بفرستید. nvarchar برای ستونی که varchar است، Seek را به Scan تبدیل می‌کند.', 'منطق پرتغییر را این‌جا قفل نکنید؛ هر اصلاح یعنی استقرار روی خود پایگاه‌داده.']
                    : ['A procedure holds several statements, a transaction, and side effects. It is not called from inside SELECT.', 'Pass parameters with the real column type. An nvarchar sent to a varchar column turns a seek into a scan.', 'Do not lock fast-changing rules here. Every fix is a deploy onto the database itself.']
                  : fa
                    ? ['تابع اسکالر یک مقدار برمی‌گرداند و می‌تواند در SELECT باشد، اما اغلب برای هر سطر جدا اجرا می‌شود.', 'آن اجرا ایندکس را بی‌اثر می‌کند، چون موتور باید تابع را صدا بزند نه اینکه کلید را مقایسه کند.', 'تابع نباید بنویسد. برای مالیات، محاسبه را در خود کوئری بنویسید.']
                    : ['A scalar function returns one value and may appear in SELECT, but it often runs once per row.', 'That call defeats the index: the engine must invoke the function instead of comparing the key.', 'A function must not write. For a tax amount, write the arithmetic in the query itself.']
            }
          />
        </div>
      </div>
    </Frame>
  )
}

function ScaleSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  const replica = mode === 0
  return (
    <Frame
      kicker={tx(fa, 'Scale · Copies and slices', 'مقیاس · نسخه و برش')}
      title={tx(fa, replica ? 'Replication copies the database' : 'Partitioning slices one table', replica ? 'تکرار، پایگاه‌داده را کپی می‌کند' : 'بخش‌بندی، یک جدول را برش می‌زند')}
      lede={tx(
        fa,
        'Replication adds servers. Partitioning keeps one huge table manageable. They solve different problems.',
        'تکرار سرور اضافه می‌کند. بخش‌بندی یک جدول خیلی بزرگ را قابل‌کنترل می‌کند. مسئله‌شان فرق دارد.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes
            items={fa ? ['تکرار', 'بخش‌بندی'] : ['Replication', 'Partitioning']}
            active={mode}
            onPick={setMode}
          />
          {replica ? (
            <div className="ps-arch" dir="ltr">
              <div className="ps-arch__app">App · writes</div>
              <div className="ps-arch__primary">
                Primary
                <small>{tx(fa, 'accepts writes', 'نوشتن')}</small>
              </div>
              <div className="ps-arch__reps">
                <div>
                  Replica A<small>{tx(fa, 'reads', 'خواندن')}</small>
                </div>
                <div>
                  Replica B<small>{tx(fa, 'reads', 'خواندن')}</small>
                </div>
              </div>
              <p className="ps-plan__cost">{tx(fa, 'Writes go to one primary. Reads can spread.', 'نوشتن به یک اصلی می‌رود. خواندن می‌تواند پخش شود.')}</p>
            </div>
          ) : (
            <div className="ps-parts" dir="ltr">
              <div className="ps-parts__title">orders</div>
              {['2024', '2025', '2026'].map((year) => (
                <div key={year} className={year === '2026' ? 'is-hot' : ''}>
                  <b>{year}</b>
                  <span>
                    {year === '2026'
                      ? tx(fa, 'query touches this slice', 'کوئری فقط این برش را می‌خواند')
                      : tx(fa, 'untouched', 'دست نخورده')}
                  </span>
                </div>
              ))}
              <p className="ps-plan__cost">{tx(fa, 'A date filter skips the other years.', 'فیلتر تاریخ، سال‌های دیگر را رد می‌کند.')}</p>
            </div>
          )}
        </div>
        <div className="ps-side">
          <Points
            items={
              replica
                ? fa
                  ? ['اصلی رکورد لاگ را می‌فرستد. نسخه، همان B-tree را با کمی تأخیر دوباره می‌سازد.', 'تکرار همگام منتظر نسخه می‌ماند؛ ناهمگام سریع‌تر است و چند ثانیه داده از دست می‌دهد.', 'خواندن موجودی دقیق باید به اصلی برود. گزارش به نسخه.', 'نوشتن همچنان از یک اصلی رد می‌شود. نسخهٔ دوم گلوگاه نوشتن را حل نمی‌کند.']
                  : ['The primary ships log records. The replica rebuilds the same B-tree a little later.', 'Synchronous replication waits for the replica. Asynchronous is faster and can lose a few seconds.', 'An exact balance must be read on the primary. A report can use the replica.', 'Writes still go through one primary. A second copy does not remove the write bottleneck.']
                : fa
                  ? ['هر برش B-tree خودش را دارد. حذف یک سال، حذف یک درخت است نه میلیون DELETE.', 'اگر شرط روی ستون برش باشد، بهینه‌ساز بقیهٔ درخت‌ها را باز نمی‌کند. این partition elimination است.', 'کوئری بدون آن ستون، همهٔ برش‌ها را می‌خواند.', 'بخش‌بندی جایگزین ایندکس نیست. داخل هر برش همچنان به ایندکس همان کوئری نیاز دارید.']
                  : ['Each slice has its own B-tree. Dropping a year drops one tree instead of millions of DELETEs.', 'If the predicate is on the partition column, the optimizer never opens the other trees. That is partition elimination.', 'A query without that column reads every slice.', 'Partitioning does not replace an index. Each slice still needs the index that query uses.']
            }
          />
          <CodeBlock
            lang="sql"
            code={
              replica
                ? `-- app: writes → primary
-- reports → replica connection string
-- never mix them in one transaction`
                : `-- partition orders by year(order_date)
SELECT id, total
FROM orders
WHERE order_date >= '2026-01-01'
  AND order_date <  '2027-01-01';
-- other year slices are skipped`
            }
          />
        </div>
      </div>
    </Frame>
  )
}

const RECOVERY = [
  { t: '02:00', en: 'Full backup', fa: 'پشتیبان کامل', kind: 'full' },
  { t: '06:00', en: 'Log backup', fa: 'پشتیبان لاگ', kind: 'log' },
  { t: '10:00', en: 'Log backup', fa: 'پشتیبان لاگ', kind: 'log' },
  { t: '10:40', en: 'Crash', fa: 'خرابی', kind: 'crash' },
]

function BackupSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  const [failed, setFailed] = useState(false)
  return (
    <Frame
      kicker={tx(fa, 'Survive · Backup & HA', 'بقا · پشتیبان و دسترس‌پذیری')}
      title={tx(fa, mode === 0 ? 'Restore to a point in time' : 'When the primary dies', mode === 0 ? 'بازیابی تا یک لحظه' : 'وقتی سرور اصلی می‌میرد')}
      lede={tx(
        fa,
        'A backup you have never restored is a hope. High availability is a second server that can take over.',
        'پشتیبانی که هرگز بازیابی نشده، فقط امید است. دسترس‌پذیری بالا یعنی سرور دومی که بتواند جای اولی را بگیرد.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes
            items={fa ? ['بازیابی', 'تعویض سرور'] : ['Recovery', 'Failover']}
            active={mode}
            onPick={setMode}
          />
          {mode === 0 ? (
            <ol className="ps-time" dir="ltr">
              {RECOVERY.map((ev) => (
                <li key={ev.t} className={`is-${ev.kind}`}>
                  <b>{ev.t}</b>
                  <span>{fa ? ev.fa : ev.en}</span>
                </li>
              ))}
              <p className="ps-plan__cost">
                {tx(fa, 'Restore full 02:00, then logs, stop before 10:40.', 'کاملِ ۰۲:۰۰ را برگردانید، بعد لاگ‌ها، و پیش از ۱۰:۴۰ بایستید.')}
              </p>
            </ol>
          ) : (
            <div className="ps-ha" dir="ltr">
              <button type="button" className={failed ? 'is-dead' : 'is-live'} onClick={() => setFailed(true)}>
                <b>Primary</b>
                <span>{failed ? 'down' : 'serving'}</span>
              </button>
              <i className={failed ? 'is-flip' : ''} />
              <button type="button" className={failed ? 'is-live' : ''} onClick={() => setFailed(false)}>
                <b>Secondary</b>
                <span>{failed ? 'promoted' : 'standby'}</span>
              </button>
              <p className="ps-plan__cost">
                {failed
                  ? tx(fa, 'Secondary is now primary. Click it to reset.', 'ثانویه حالا اصلی است. برای برگشت رویش بزنید.')
                  : tx(fa, 'Click Primary to fail it over.', 'روی Primary بزنید تا از کار بیفتد.')}
              </p>
            </div>
          )}
        </div>
        <div className="ps-side">
          <Points
            items={
              mode === 0
                ? fa
                  ? ['پشتیبان کامل، صفحه‌های داده را کپی می‌کند؛ همان صفحه‌های B-tree.', 'در حالت بازیابی Full، پشتیبان لاگ زنجیره را کامل می‌کند تا بتوانید ۱۰:۳۹ را برگردانید نه فقط ۰۲:۰۰ را.', 'حالت Simple زنجیره را می‌شکند. لاگ برای بازیابی لحظه‌ای نگه داشته نمی‌شود.', 'یک فایل bak که هرگز RESTORE نشده، پشتیبان نیست. بازیابی را تمرین کنید.']
                  : ['A full backup copies the data pages — the same pages the B-tree lives on.', 'In the Full recovery model, log backups complete the chain so you can restore 10:39, not only 02:00.', 'Simple recovery breaks that chain. The log is not kept for point-in-time restore.', 'A .bak file that was never restored is not a backup. Practice the restore.']
                : fa
                  ? ['ثانویه همان لاگ را هم‌زمان اعمال می‌کند، پس B-tree تقریباً یک نسخهٔ زنده است.', 'تعویض سرور، اتصال را به نسخهٔ دوم می‌برد. برنامه باید reconnect کند.', 'HA سرور مرده را جبران می‌کند. DELETE اشتباه را نه؛ آن را فقط پشتیبان برمی‌گرداند.', 'RPO یعنی چقدر داده از دست می‌دهید. RTO یعنی چقدر طول می‌کشد تا بالا بیاید.']
                  : ['The secondary applies the same log as it is written, so its B-tree is a near-live copy.', 'Failover moves connections to that second copy. The app must reconnect.', 'HA covers a dead server. It does not undo a bad DELETE. Only a backup does that.', 'RPO is how much data you can lose. RTO is how long you can be down.']
            }
          />
          <CodeBlock
            lang="sql"
            code={`BACKUP DATABASE Shop
  TO DISK = N'/backups/shop.bak';

BACKUP LOG Shop
  TO DISK = N'/backups/shop.trn';`}
          />
        </div>
      </div>
    </Frame>
  )
}

function EfSlide() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [open, setOpen] = useState(true)
  return (
    <Frame
      kicker={tx(fa, 'Application · EF Core', 'برنامه · EF Core')}
      title={tx(fa, 'LINQ is still SQL', 'LINQ همچنان SQL است')}
      lede={tx(
        fa,
        'EF Core translates C# into SQL and sends it through a pooled connection. If you do not look at that SQL, you cannot tune it.',
        'EF Core کد سی‌شارپ را به SQL ترجمه می‌کند و از یک اتصالِ استخری می‌فرستد. اگر آن SQL را نبینید، نمی‌توانید تنظیمش کنید.',
      )}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <div className="ps-ef" dir="ltr">
            {['App', 'DbContext', 'Connection pool', 'SQL Server'].map((node, i) => (
              <div key={node} className="ps-ef__node">
                <b>{i + 1}</b>
                {node}
              </div>
            ))}
          </div>
          <button type="button" className="ps-modes" onClick={() => setOpen((v) => !v)}>
            <span className={open ? 'is-active' : ''}>{open ? (fa ? 'SQL تولیدشده' : 'Generated SQL') : fa ? 'نشان بده' : 'Show SQL'}</span>
          </button>
          {open && (
            <pre className="ps-sql" dir="ltr">{`SELECT [o].[Id], [o].[Total], [c].[Name]
FROM [Orders] AS [o]
INNER JOIN [Customers] AS [c]
  ON [o].[CustomerId] = [c].[Id]
WHERE [o].[Status] = N'open'`}</pre>
          )}
        </div>
        <div className="ps-side">
          <CodeBlock
            lang="text"
            label="C#"
            code={`var rows = await db.Orders
  .Where(o => o.Status == "open")
  .Select(o => new {
      o.Id, o.Total, o.Customer.Name
  })
  .ToListAsync();`}
          />
          <Points
            items={
              fa
                ? ['Where قبل از ToList روی سرور اجرا می‌شود و می‌تواند Seek بزند. ToList زودتر، کل جدول را به حافظه می‌کشد و فیلتر در سی‌شارپ انجام می‌شود.', 'ایندکس را برای همان ستونی بسازید که Where استفاده می‌کند. EF ایندکس را از روی LINQ حدس نمی‌زند.', 'کلید خارجی در EF ایندکس نمی‌سازد. CustomerId را خودتان ایندکس کنید.', 'کوئری داخل حلقه همان N+1 است: یک Seek برای لیست و یک Seek برای هر سطر.', 'SQL لاگ‌شده را در پلن واقعی ببینید. اگر Clustered Index Scan بود، شکل LINQ یا ایندکس غلط است.']
                : ['Where before ToList runs on the server and can seek. ToList first pulls the whole table into memory and filters in C#.', 'Build the index on the column the Where uses. EF does not invent that index from the LINQ.', 'An EF foreign key does not create an index. Index CustomerId yourself.', 'A query inside a loop is N+1: one seek for the list, then one seek per row.', 'Read the logged SQL in the real plan. A Clustered Index Scan means the LINQ shape or the index is wrong.']
            }
          />
        </div>
      </div>
    </Frame>
  )
}

function ChoiceSlide({ kicker, title, lede, modes, Visual }) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [i, setI] = useState(0)
  const mode = modes[i]
  return (
    <Frame
      kicker={tx(fa, kicker[0], kicker[1])}
      title={tx(fa, title[0], title[1])}
      lede={tx(fa, lede[0], lede[1])}
    >
      <div className="ps-grid">
        <div className="ps-viz">
          <Modes items={modes.map((m) => (fa ? m.label[1] : m.label[0]))} active={i} onPick={setI} />
          <Visual i={i} fa={fa} />
          <p className="ps-plan__cost">{tx(fa, mode.cost[0], mode.cost[1])}</p>
        </div>
        <div className="ps-side">
          <p className="ps-callout">{tx(fa, mode.note[0], mode.note[1])}</p>
          <Points items={fa ? mode.points[1] : mode.points[0]} />
          <CodeBlock lang={mode.lang || 'sql'} label={mode.file} code={mode.code} />
        </div>
      </div>
    </Frame>
  )
}

function TypesVisual({ i }) {
  const rows = [
    ['sku nvarchar', 'parameter int', 'CONVERT_IMPLICIT', 'Scan'],
    ['money as float', '0.1 + 0.2', '0.30000000000000004', 'decimal(19,4)'],
    ['datetime', '3.33 ms', 'datetime2(0)', '1 second, 6 bytes less'],
  ][i]
  return (
    <div className="ps-conv" dir="ltr">
      {rows.map((cell) => (
        <div key={cell} className="ps-page">
          <span>{cell}</span>
        </div>
      ))}
    </div>
  )
}

function TypesSlide() {
  return (
    <ChoiceSlide
      kicker={['Design · Types', 'طراحی · نوع داده']}
      title={['The type is part of the plan', 'نوع ستون بخشی از برنامهٔ اجراست']}
      lede={[
        'A wrong type does not only waste disk. It hides the key, so the B-tree cannot be seeked.',
        'نوع غلط فقط دیسک را هدر نمی‌دهد. کلید را پنهان می‌کند و B-tree دیگر Seek نمی‌شود.',
      ]}
      Visual={TypesVisual}
      modes={[
        {
          label: ['Implicit convert', 'تبدیل پنهان'],
          cost: ['Plan operator: CONVERT_IMPLICIT on the column. Seek becomes Scan.', 'عملگر پلن: CONVERT_IMPLICIT روی ستون. Seek به Scan تبدیل می‌شود.'],
          note: [
            'The column is nvarchar and the parameter is int. SQL Server converts every row of the column, not the parameter, because the column has lower precedence.',
            'ستون nvarchar است و پارامتر int. SQL Server هر سطر ستون را تبدیل می‌کند نه پارامتر را، چون تقدم نوع ستون پایین‌تر است.',
          ],
          points: [
            ['Convert the parameter to the column’s type, never the other way.', 'A mismatched EF type (string vs int) is the usual cause.', 'varchar compared with nvarchar also converts, and it can block a seek.', 'Look for a yellow warning on the operator, or CONVERT_IMPLICIT in the plan XML.'],
            ['پارامتر را به نوع ستون تبدیل کنید، نه برعکس.', 'نوع ناهماهنگ در EF (رشته در برابر int) علت رایج است.', 'مقایسهٔ varchar با nvarchar هم تبدیل می‌سازد و می‌تواند Seek را ببندد.', 'هشدار زرد روی عملگر را ببینید، یا CONVERT_IMPLICIT را در XML پلن.'],
          ],
          code: `-- column: sku nvarchar(20)
-- this converts every sku, then scans
WHERE sku = 100

-- this seeks
WHERE sku = N'100'`,
        },
        {
          label: ['Money', 'پول'],
          cost: ['float cannot represent 0.1 exactly. Money drifts.', 'float عدد ۰٫۱ را دقیق نگه نمی‌دارد. مبلغ جابه‌جا می‌شود.'],
          note: [
            'Store money as decimal. float and real are binary fractions. They are for scientific measurement, not for a balance.',
            'پول را decimal ذخیره کنید. float و real کسر دودویی‌اند. برای اندازهٔ علمی‌اند، نه برای موجودی.',
          ],
          points: [
            ['decimal(19,4) is the usual money shape. Pick scale and stop.', 'Never SUM a float and compare it to zero with =.', 'The old money type exists. decimal is clearer and precise.', 'Rounding belongs in one place, not in every report.'],
            ['شکل معمول پول decimal(19,4) است. دقت را انتخاب کنید و تمام.', 'هرگز float را SUM نکنید و با = با صفر مقایسه نکنید.', 'نوع قدیمی money هست. decimal روشن‌تر و دقیق است.', 'گرد کردن باید یک‌جا باشد، نه در هر گزارش.'],
          ],
          code: `price decimal(19,4) NOT NULL
-- not float, not real

SELECT SUM(price) FROM lines
WHERE order_id = 7;`,
        },
        {
          label: ['Date & size', 'تاریخ و اندازه'],
          cost: ['A narrower key means more keys per 8 KB page and a shorter tree.', 'کلید باریک‌تر یعنی کلید بیشتر در هر صفحهٔ ۸ کیلوبایت و درخت کوتاه‌تر.'],
          note: [
            'datetime rounds to 3.33 ms and uses 8 bytes. datetime2(0) is accurate to a second in 6 bytes. int is 4 bytes; bigint is 8 and is what you want only past 2 billion.',
            'datetime به ۳٫۳۳ میلی‌ثانیه گرد می‌شود و ۸ بایت است. datetime2(0) تا یک ثانیه دقیق است و ۶ بایت. int چهار بایت است؛ bigint هشت بایت است و فقط بعد از دو میلیارد لازم می‌شود.',
          ],
          points: [
            ['Put the clustering key on a narrow, ever-increasing column when inserts are the hot path.', 'A random uniqueidentifier as the clustered key splits pages all day.', 'nchar(100) stores 100 characters even when the name is “Ada”. nvarchar(100) stores what you write, but the declared length still affects memory grants.', 'Do not use varchar for Persian text. Use nvarchar.'],
            ['اگر درج زیاد است، کلید خوشه‌ای را روی ستونی باریک و همیشه صعودی بگذارید.', 'uniqueidentifier تصادفی به‌عنوان کلید خوشه‌ای، تمام روز صفحه را نصف می‌کند.', 'nchar(100) حتی برای «Ada» صد نویسه ذخیره می‌کند. طول nvarchar هم روی memory grant اثر دارد.', 'متن فارسی را varchar نگذارید. nvarchar.'],
          ],
          code: `id        int IDENTITY(1,1) PRIMARY KEY
created   datetime2(0) NOT NULL
name      nvarchar(80) NOT NULL
-- guid is fine as a nonclustered alternate key
-- it is a poor clustered key`,
        },
      ]}
    />
  )
}

function DesignVisual({ i }) {
  if (i === 0) {
    return (
      <div className="ps-conv" dir="ltr">
        <div className="ps-page is-root">
          <span>city</span>
          <span>created_at</span>
        </div>
        <div className="ps-tags">
          <li className="is-good">WHERE city = AND created_at &gt; → seek</li>
          <li className="is-bad">WHERE created_at &gt; only → no seek</li>
        </div>
      </div>
    )
  }
  if (i === 1) {
    return (
      <div className="ps-parts" dir="ltr">
        <div className="is-hot">
          <b>open orders</b>
          <span>filtered index keeps only this slice of the key</span>
        </div>
        <div>
          <b>closed orders</b>
          <span>not in the index at all</span>
        </div>
      </div>
    )
  }
  return (
    <div className="ps-meter" dir="ltr">
      <div className="ps-meter__label">logical fragmentation 34%</div>
      <div className="ps-meter__track">
        <div className="ps-meter__bar is-bad" style={{ width: '34%' }} />
      </div>
      <ul className="ps-tags">
        <li className="is-good">under 10% · leave it</li>
        <li>10–30% · REORGANIZE</li>
        <li className="is-bad">over 30% · REBUILD</li>
      </ul>
    </div>
  )
}

function IndexDesignSlide() {
  return (
    <ChoiceSlide
      kicker={['Speed · Index design', 'سرعت · طراحی ایندکس']}
      title={['Which columns, in which order', 'کدام ستون، به چه ترتیبی']}
      lede={[
        'A B-tree only helps a predicate that matches its sort order from the left. The rest of index design is about what sits in the leaf, and how often pages split.',
        'B-tree فقط به شرطی کمک می‌کند که از سمت چپ با ترتیب کلید جور باشد. بقیهٔ طراحی ایندکس این است که در برگ چه چیزی باشد و صفحه چند وقت یک‌بار نصف شود.',
      ]}
      Visual={DesignVisual}
      modes={[
        {
          label: ['Column order', 'ترتیب ستون'],
          cost: ['(city, created_at) can seek city, or city plus a date range. It cannot seek a date alone.', '(city, created_at) می‌تواند شهر، یا شهر به‌علاوهٔ بازهٔ تاریخ را Seek کند. تاریخِ تنها را نه.'],
          note: [
            'The leftmost prefix rule: the engine walks from the root only while the predicates match the key in order, with at most one range at the end.',
            'قانون پیشوند چپ: موتور از ریشه فقط تا جایی پایین می‌رود که شرط‌ها به ترتیب کلید جور باشند و حداکثر یک بازه در انتها باشد.',
          ],
          points: [
            ['Equality columns first, then the range column.', 'A second index on (created_at) is a different tree for the date-only query.', 'Three indexes that start with the same column are often one index with a better order.', 'The plan’s seek predicate tells you which columns were actually used.'],
            ['ستون‌های تساوی اول، بعد ستون بازه.', 'ایندکس دوم روی (created_at) درخت دیگری است برای کوئریِ فقط-تاریخ.', 'سه ایندکسی که با یک ستون شروع می‌شوند اغلب یک ایندکس با ترتیب بهترند.', 'Seek Predicate در پلن می‌گوید کدام ستون واقعاً استفاده شده.'],
          ],
          code: `CREATE INDEX ix_orders_city_created
  ON orders(city, created_at)
  INCLUDE (total);

-- seeks
WHERE city = N'Tehran'
  AND created_at >= '2026-01-01'

-- does not seek this index
WHERE created_at >= '2026-01-01'`,
        },
        {
          label: ['Filtered', 'فیلترشده'],
          cost: ['The tree stores only open orders, so it stays small and selective.', 'درخت فقط سفارش‌های باز را نگه می‌دارد؛ کوچک و گزیننده می‌ماند.'],
          note: [
            'A filtered index is a B-tree with a WHERE. It is the right tool for a queue table where 99% of rows are closed and you only read the open ones.',
            'ایندکس فیلترشده یک B-tree با WHERE است. برای جدول صف که ۹۹٪ سطرها بسته‌اند و شما فقط بازها را می‌خوانید، ابزار درست است.',
          ],
          points: [
            ['The query’s predicate must imply the filter, or the optimizer will not pick the index.', 'Parameterized queries sometimes fail that match. Test the actual plan.', 'Unique filtered indexes enforce a rule only on the matching rows, such as one open cart per customer.', 'Every extra index slows INSERT and UPDATE. Filter it or do not create it.'],
            ['شرط کوئری باید فیلتر را نتیجه بدهد، وگرنه بهینه‌ساز ایندکس را برنمی‌دارد.', 'کوئری پارامتردار گاهی این تطبیق را از دست می‌دهد. پلن واقعی را آزمایش کنید.', 'ایندکس یکتای فیلترشده فقط روی سطرهای مطابق قانون می‌گذارد؛ مثلاً یک سبد باز برای هر مشتری.', 'هر ایندکس اضافه INSERT و UPDATE را کند می‌کند. یا فیلترش کنید یا نسازید.'],
          ],
          code: `CREATE INDEX ix_orders_open
  ON orders(customer_id)
  INCLUDE (total)
  WHERE status = N'open';`,
        },
        {
          label: ['Fragmentation', 'تکه‌تکه شدن'],
          cost: ['Page splits leave leaf pages half empty and out of order on disk.', 'نصف شدن صفحه، برگ‌ها را نیمه‌خالی و روی دیسک نامرتب می‌کند.'],
          note: [
            'Fragmentation matters for large range scans off disk. A seek of one key barely notices it. Rebuilding every night is a ritual, not a diagnosis.',
            'تکه‌تکه شدن برای پیمایش بازه‌های بزرگ از روی دیسک مهم است. Seek یک کلید تقریباً متوجهش نمی‌شود. بازسازی هر شب یک عادت است، نه تشخیص.',
          ],
          points: [
            ['Fill factor under 100 leaves free space so random inserts split less often. An identity key rarely needs it.', 'REORGANIZE defragments online and is enough around 10–30%.', 'REBUILD rewrites the tree. It is offline unless ONLINE = ON, which needs a suitable edition.', 'Rebuild also updates statistics with a full scan. That is often the real win.'],
            ['Fill factor زیر ۱۰۰ جا خالی می‌گذارد تا درج تصادفی کمتر صفحه را نصف کند. کلید identity معمولاً لازم ندارد.', 'REORGANIZE آنلاین مرتب می‌کند و حوالی ۱۰ تا ۳۰٪ کافی است.', 'REBUILD درخت را از نو می‌نویسد. بدون ONLINE = ON آفلاین است و آن گزینه ویرایش مناسب می‌خواهد.', 'Rebuild آمار را هم با پیمایش کامل تازه می‌کند. اغلب سود واقعی همین است.'],
          ],
          code: `ALTER INDEX ix_orders_city_created
  ON orders REORGANIZE;

ALTER INDEX ix_orders_city_created
  ON orders REBUILD WITH (ONLINE = ON, FILLFACTOR = 90);`,
        },
      ]}
    />
  )
}

function StatsVisual({ i }) {
  const heights = i === 1 ? [20, 18, 8, 6] : [92, 18, 8, 6]
  const labels = ['Tehran', 'Shiraz', 'Yazd', 'Other']
  return (
    <div className="ps-hist" dir="ltr">
      {heights.map((h, n) => (
        <div key={labels[n]}>
          <i style={{ height: `${h}%` }} />
          <b>{labels[n]}</b>
        </div>
      ))}
    </div>
  )
}

function StatsSlide() {
  return (
    <ChoiceSlide
      kicker={['Speed · Statistics', 'سرعت · آمار']}
      title={['The optimizer believes the histogram', 'بهینه‌ساز هیستوگرام را باور می‌کند']}
      lede={[
        'A B-tree tells the engine where a key is. Statistics tell it how many rows that key will return. A bad guess picks a bad join and a bad memory grant.',
        'B-tree به موتور می‌گوید کلید کجاست. آمار می‌گوید آن کلید چند سطر برمی‌گرداند. حدس بد، JOIN بد و memory grant بد انتخاب می‌کند.',
      ]}
      Visual={StatsVisual}
      modes={[
        {
          label: ['Histogram', 'هیستوگرام'],
          cost: ['Tehran is most of the table. A seek that still returns 900,000 rows may lose to a scan.', 'تهران بیشتر جدول است. Seek که ۹۰۰٬۰۰۰ سطر برگرداند ممکن است به Scan ببازد.'],
          note: [
            'The histogram stores up to 200 steps of the leading column: how many rows equal that value, and how many fall before the next step. Density is the average for values that are not steps.',
            'هیستوگرام تا ۲۰۰ پله از ستون اول را نگه می‌دارد: چند سطر برابر آن مقدارند و چند سطر تا پلهٔ بعد. Density میانگین مقدارهایی است که خودشان پله نیستند.',
          ],
          points: [
            ['Read EQ_ROWS for a known value and AVG_RANGE_ROWS for a value between steps.', 'Estimated rows far from actual rows means the plan was chosen on a lie.', 'Multi-column stats exist. The optimizer does not automatically know that city and status are correlated.', 'A filtered statistic can describe just the open rows.'],
            ['برای مقدار شناخته‌شده EQ_ROWS را بخوانید و برای مقدار بین دو پله AVG_RANGE_ROWS را.', 'فاصلهٔ سطر تخمینی از سطر واقعی یعنی پلن روی یک دروغ انتخاب شده.', 'آمار چندستونی هست. بهینه‌ساز خودش نمی‌داند شهر و وضعیت به هم وابسته‌اند.', 'آمار فیلترشده می‌تواند فقط سطرهای باز را توصیف کند.'],
          ],
          code: `DBCC SHOW_STATISTICS
  (N'orders', N'ix_orders_city_created');
-- RANGE_HI_KEY, EQ_ROWS, RANGE_ROWS, AVG_RANGE_ROWS`,
        },
        {
          label: ['Stale stats', 'آمار کهنه'],
          cost: ['After a bulk load the histogram still says Tehran is small. The plan seeks, then drowns.', 'بعد از بار زیاد، هیستوگرام هنوز می‌گوید تهران کوچک است. پلن Seek می‌کند و بعد غرق می‌شود.'],
          note: [
            'Auto-update uses a modification threshold. On large tables that threshold is far above a trickle of changes, so a big overnight load can leave stats stale until you update them.',
            'به‌روزرسانی خودکار یک آستانهٔ تغییر دارد. روی جدول بزرگ آن آستانه خیلی بالاتر از تغییرات قطره‌ای است، پس یک بار شبانه می‌تواند آمار را کهنه بگذارد تا خودتان تازه کنید.',
          ],
          points: [
            ['After ETL, UPDATE STATISTICS on the columns the next queries filter.', 'FULLSCAN is accurate and expensive. A good sample is usually enough.', 'Sp_updatestats only touches stats that changed. It is a check, not a nightly rebuild of every index.', 'The actual plan shows estimated versus actual on every operator. Start there.'],
            ['بعد از ETL، آمار ستون‌هایی را که کوئری بعدی فیلتر می‌کند UPDATE کنید.', 'FULLSCAN دقیق و گران است. یک نمونهٔ خوب معمولاً کافی است.', 'sp_updatestats فقط آمار تغییرکرده را لمس می‌کند. بررسی است، نه بازسازی شبانهٔ هر ایندکس.', 'پلن واقعی تخمین را در برابر واقعیت روی هر عملگر نشان می‌دهد. از همان شروع کنید.'],
          ],
          code: `UPDATE STATISTICS orders
  ix_orders_city_created
  WITH SAMPLE 30 PERCENT;

-- after a full reload
UPDATE STATISTICS orders WITH FULLSCAN;`,
        },
      ]}
    />
  )
}

function JoinsVisual({ i }) {
  const title = ['Nested loops', 'Merge', 'Hash'][i]
  const detail = [
    '50 outer rows × index seek on the inner key',
    'both inputs already sorted on the join key',
    'build a table on the small side, probe with the large side',
  ][i]
  return (
    <div className="ps-conv" dir="ltr">
      <div className="ps-page is-root">
        <span>{title}</span>
      </div>
      <p className="ps-plan__cost">{detail}</p>
    </div>
  )
}

function JoinsSlide() {
  return (
    <ChoiceSlide
      kicker={['Speed · Joins', 'سرعت · JOIN']}
      title={['Three ways to join, one is wrong here', 'سه راه برای JOIN؛ این‌جا یکی غلط است']}
      lede={[
        'The optimizer picks nested loops, merge, or hash from the estimates. Give it a bad estimate and it picks a join that spills out of memory into tempdb.',
        'بهینه‌ساز از روی تخمین، nested loops یا merge یا hash را برمی‌دارد. تخمین بد بدهید تا JOINی بردارد که از حافظه سرریز شود و به tempdb برود.',
      ]}
      Visual={JoinsVisual}
      modes={[
        {
          label: ['Nested loops', 'حلقهٔ تودرتو'],
          cost: ['Best when the outer side is small and the inner side is seekable.', 'وقتی سمت بیرونی کوچک است و سمت درونی Seek دارد، بهترین است.'],
          note: [
            'For each outer row the engine seeks the inner index. Fifty customers times a seek is cheap. Five million customers times a seek is a disaster.',
            'برای هر سطر بیرونی، موتور ایندکس درونی را Seek می‌کند. پنجاه مشتری ضربدر یک Seek ارزان است. پنج میلیون مشتری ضربدر Seek فاجعه است.',
          ],
          points: [
            ['The outer input should be the smaller, already filtered side.', 'The inner side needs an index on the join key or this becomes a scan per row.', 'A key lookup inside the loop multiplies. Cover the inner index.', 'Actual rows much higher than estimated is how a loop gets chosen by mistake.'],
            ['ورودی بیرونی باید سمت کوچک‌تر و از قبل فیلترشده باشد.', 'سمت درونی باید روی کلید JOIN ایندکس داشته باشد وگرنه به ازای هر سطر یک Scan است.', 'Key Lookup داخل حلقه ضرب می‌شود. ایندکس درونی را پوشش دهید.', 'سطر واقعی خیلی بیشتر از تخمین، همان راهی است که حلقه اشتباهاً انتخاب می‌شود.'],
          ],
          code: `-- outer: today's 50 orders
-- inner: seek customers by id
SELECT o.id, c.name
FROM orders o
JOIN customers c ON c.id = o.customer_id
WHERE o.created_at >= CAST(SYSUTCDATETIME() AS date);`,
        },
        {
          label: ['Merge', 'ادغام'],
          cost: ['Both sides are read once, in key order. A sort to make that order can cost more than the merge saves.', 'هر دو سمت یک‌بار و به ترتیب کلید خوانده می‌شوند. Sort برای ساختن آن ترتیب می‌تواند بیشتر از سود merge هزینه داشته باشد.'],
          note: [
            'Merge walks two sorted inputs like a zipper. It is ideal when both sides are already ordered by the join key, often because that key is the clustered index.',
            'Merge دو ورودی مرتب را مثل زیپ جلو می‌برد. وقتی هر دو سمت از قبل با کلید JOIN مرتب باشند ایده‌آل است؛ اغلب چون آن کلید، ایندکس خوشه‌ای است.',
          ],
          points: [
            ['A many-to-many merge needs a worktable in tempdb. The plan says so.', 'If you see a Sort operator just to feed the merge, check whether a hash would be cheaper.', 'Equality only. A range predicate is not a merge join.', 'This is the join you want for two large inputs that share an index order.'],
            ['Merge چندبه‌چند به worktable در tempdb نیاز دارد. پلن این را می‌گوید.', 'اگر Sort را فقط برای تغذیهٔ merge دیدید، بررسی کنید hash ارزان‌تر نیست.', 'فقط تساوی. شرط بازه merge join نیست.', 'این JOINی است که برای دو ورودی بزرگ با ترتیب ایندکس مشترک می‌خواهید.'],
          ],
          code: `-- both clustered on id
SELECT c.id, o.total
FROM customers c
JOIN orders o ON o.customer_id = c.id;`,
        },
        {
          label: ['Hash', 'هش'],
          cost: ['The small side is built into a hash table. If the grant is too small, the table spills to tempdb.', 'سمت کوچک در یک جدول هش ساخته می‌شود. اگر grant کوچک باشد، جدول به tempdb سرریز می‌کند.'],
          note: [
            'Hash join makes no use of index order. It needs memory. A spill (yellow warning, or actual spills in the plan) means the grant was wrong, usually because statistics were wrong.',
            'Hash join از ترتیب ایندکس استفاده نمی‌کند. حافظه می‌خواهد. Spill (هشدار زرد، یا spill واقعی در پلن) یعنی grant غلط بوده، معمولاً چون آمار غلط بوده.',
          ],
          points: [
            ['Build on the smaller input. The plan’s “build” versus “probe” shows which.', 'A spill reads and writes tempdb. Fix the estimate before you add memory.', 'Hash is normal for a large unindexed join. It is not automatically a bug.', 'tempdb on a slow disk makes every spill visible to the user.'],
            ['روی ورودی کوچک‌تر بسازید. «build» و «probe» در پلن نشان می‌دهد کدام است.', 'Spill از tempdb می‌خواند و می‌نویسد. قبل از افزودن حافظه، تخمین را درست کنید.', 'Hash برای JOIN بزرگ بدون ایندکس عادی است. خودش به‌خودی‌خود باگ نیست.', 'tempdb روی دیسک کند، هر spill را برای کاربر قابل‌دیدن می‌کند.'],
          ],
          code: `-- warning in the plan: hash spill to tempdb
-- first fix the estimate
UPDATE STATISTICS orders WITH FULLSCAN;`,
        },
      ]}
    />
  )
}

function SniffVisual({ i }) {
  return (
    <div className="ps-conv" dir="ltr">
      <div className="ps-page">
        <span>{i === 0 ? 'cache: nested loops for Village (2 rows)' : i === 1 ? 'Tehran reuses that plan · 900,000 seeks' : 'RECOMPILE · a new plan for this value'}</span>
      </div>
    </div>
  )
}

function SniffSlide() {
  return (
    <ChoiceSlide
      kicker={['Speed · Plan cache', 'سرعت · حافظهٔ پلن']}
      title={['Parameter sniffing', 'بو کشیدن پارامتر']}
      lede={[
        'SQL Server compiles a procedure for the first parameter value it sees, then reuses that plan. The first value can be the wrong teacher.',
        'SQL Server پروسیجر را برای اولین مقداری که می‌بیند کامپایل می‌کند و بعد همان پلن را دوباره به کار می‌برد. اولین مقدار می‌تواند معلم غلطی باشد.',
      ]}
      Visual={SniffVisual}
      modes={[
        {
          label: ['First value wins', 'مقدار اول برنده است'],
          cost: ['Village has 2 rows, so the cached plan is nested loops.', 'روستا ۲ سطر دارد، پس پلن ذخیره‌شده حلقهٔ تودرتو است.'],
          note: [
            'Sniffing is not a bug. It is how one plan gets tailored. It becomes a bug when one procedure serves both a tiny value and a huge value.',
            'بو کشیدن باگ نیست. روش متناسب کردن یک پلن است. وقتی یک پروسیجر هم به مقدار خیلی کوچک خدمت می‌کند هم به مقدار خیلی بزرگ، باگ می‌شود.',
          ],
          points: [
            ['Query Store shows the two plans and which one is forced.', 'A local variable hides the value, so the optimizer uses density instead of the histogram. That is a different guess, not a fix by magic.', 'OPTIMIZE FOR (@city = N\'Tehran\') freezes the plan toward one value.', 'RECOMPILE compiles every call. Correct plans, more CPU. Right for a rare report, wrong for a procedure called a thousand times a second.'],
            ['Query Store دو پلن را نشان می‌دهد و این‌که کدام تحمیل شده.', 'متغیر محلی مقدار را پنهان می‌کند تا بهینه‌ساز به‌جای هیستوگرام از density استفاده کند. حدس دیگری است، نه جادو.', 'OPTIMIZE FOR پلن را به سمت یک مقدار ثابت می‌کند.', 'RECOMPILE هر بار کامپایل می‌کند. پلن درست، CPU بیشتر. برای گزارش کمیاب درست است و برای پروسیجری که هزار بار در ثانیه صدا می‌شود غلط.'],
          ],
          code: `CREATE PROCEDURE usp_orders @city nvarchar(80)
AS
SELECT id, total
FROM orders
WHERE city = @city;

EXEC usp_orders N'Village'; -- compiles the tiny plan
EXEC usp_orders N'Tehran';  -- reuses it`,
        },
        {
          label: ['The bad reuse', 'استفادهٔ دوبارهٔ بد'],
          cost: ['Tehran pays one seek per row because the plan was taught by Village.', 'تهران به ازای هر سطر یک Seek می‌دهد چون پلن را روستا یاد داده.'],
          note: [
            'Look at the compiled parameter value in the plan properties. If it is not the value that is hurting you, you are looking at a sniffed plan.',
            'مقدار پارامتر کامپایل‌شده را در ویژگی‌های پلن ببینید. اگر همان مقداری نیست که اذیتتان می‌کند، دارید به یک پلن بوکشیده‌شده نگاه می‌کنید.',
          ],
          points: [
            ['Do not RECOMPILE the whole workload to silence one procedure.', 'Sometimes two procedures, one for the selective path and one for the rest, are clearer than a hint.', 'A parameter type mismatch (nvarchar variable, varchar column) sniffs and also converts.', 'Freeing the plan cache with DBCC FREEPROCCACHE is a hammer. It will sniff again on the next unlucky call.'],
            ['کل بار سیستم را RECOMPILE نکنید تا یک پروسیجر ساکت شود.', 'گاهی دو پروسیجر، یکی برای مسیر گزیننده و یکی برای بقیه، از یک hint روشن‌تر است.', 'ناهماهنگی نوع پارامتر (متغیر nvarchar، ستون varchar) هم بو می‌کشد هم تبدیل می‌کند.', 'خالی کردن کش با DBCC FREEPROCCACHE چکش است. صدا کردن بعدیِ بدشانس دوباره بو می‌کشد.'],
          ],
          code: `-- in the plan XML
-- ParameterCompiledValue="N'Village'"
-- while the slow call sent N'Tehran'`,
        },
        {
          label: ['A deliberate fix', 'درمان آگاهانه'],
          cost: ['Recompile this statement only. The rest of the procedure keeps its plan.', 'فقط همین دستور را دوباره کامپایل کنید. بقیهٔ پروسیجر پلنش را نگه می‌دارد.'],
          note: [
            'Pick the fix from the call rate. A report can recompile. An API that runs on every page view should get a plan that is acceptable for every common value, or two procedures.',
            'درمان را از روی تعداد صدا زدن انتخاب کنید. گزارش می‌تواند دوباره کامپایل شود. APIی که هر بار نمایش صفحه اجرا می‌شود باید پلنی داشته باشد که برای هر مقدار رایج قابل‌قبول باشد، یا دو پروسیجر.',
          ],
          points: [
            ['OPTION (RECOMPILE) on the statement, not WITH RECOMPILE on the whole procedure, unless you mean the whole procedure.', 'Keep the hint next to a comment that names the two shapes it is protecting.', 'Test both Village and Tehran in the actual plan after the change.', 'Query Store plan forcing is how you stop a regression without editing the procedure. Remember to unforce it later.'],
            ['OPTION (RECOMPILE) روی همان دستور، نه WITH RECOMPILE روی کل پروسیجر، مگر این‌که واقعاً کل پروسیجر را بخواهید.', 'hint را کنار توضیحی بگذارید که دو شکلی را که محافظت می‌کند نام ببرد.', 'بعد از تغییر، هم روستا و هم تهران را در پلن واقعی آزمایش کنید.', 'تحمیل پلن در Query Store جلوی پس‌رفت را بدون ویرایش پروسیجر می‌گیرد. یادتان باشد بعداً بردارید.'],
          ],
          code: `SELECT id, total
FROM orders
WHERE city = @city
OPTION (RECOMPILE);`,
        },
      ]}
    />
  )
}

function WalVisual({ i }) {
  const steps = ['buffer', 'log', 'commit', 'checkpoint']
  return (
    <ol className="ps-time" dir="ltr">
      {steps.map((step, n) => (
        <li key={step} className={n <= i ? 'is-full' : ''}>
          <b>0{n + 1}</b>
          <span>{step}</span>
        </li>
      ))}
    </ol>
  )
}

function WalSlide() {
  return (
    <ChoiceSlide
      kicker={['Concurrency · The log', 'هم‌زمانی · لاگ']}
      title={['Commit waits for the log, not the data file', 'COMMIT منتظر لاگ می‌ماند، نه فایل داده']}
      lede={[
        'Durability is the transaction log. A committed row can still be only in memory in the data file. The log on disk is what makes the commit real.',
        'پایداری همان لاگ تراکنش است. سطر تأییدشده هنوز می‌تواند در فایل داده فقط در حافظه باشد. لاگ روی دیسک است که تأیید را واقعی می‌کند.',
      ]}
      Visual={WalVisual}
      modes={[
        {
          label: ['Dirty page', 'صفحهٔ کثیف'],
          cost: ['The change is in the buffer pool. The data file does not know yet.', 'تغییر در buffer pool است. فایل داده هنوز خبر ندارد.'],
          note: [
            'SQL Server changes the page in memory and marks it dirty. It also builds a log record with an LSN. Nothing is durable until that log record is written.',
            'SQL Server صفحه را در حافظه عوض می‌کند و کثیف علامت می‌زند. یک رکورد لاگ هم با LSN می‌سازد. تا وقتی آن رکورد نوشته نشود هیچ چیز پایدار نیست.',
          ],
          points: [
            ['ACID: atomicity is undo of an uncommitted transaction. Durability is redo of a committed one.', 'Consistency is the constraints. Isolation is the locking and versioning you already saw.', 'The data page and the log are two different writes, on purpose.', 'A crash with only the dirty page, and no log record, loses the change. That is correct.'],
            ['ACID: تجزیه‌ناپذیری یعنی برگرداندن تراکنش تأییدنشده. پایداری یعنی دوباره انجام دادن تراکنش تأییدشده.', 'سازگاری همان محدودیت‌هاست. انزوا همان قفل و نسخه‌ای است که دیدید.', 'صفحهٔ داده و لاگ دو نوشتن جدا هستند، عمداً.', 'خرابی با صفحهٔ کثیف و بدون رکورد لاگ، تغییر را از دست می‌دهد. این درست است.'],
          ],
          code: `-- still inside the transaction
UPDATE accounts SET balance = 80 WHERE id = 1;
-- page is dirty in memory
-- log record exists, not necessarily flushed`,
        },
        {
          label: ['Commit', 'تأیید'],
          cost: ['COMMIT does not return until the log record is on disk.', 'COMMIT برنمی‌گردد تا رکورد لاگ روی دیسک باشد.'],
          note: [
            'Write-ahead logging: the log is flushed at least up to this transaction’s LSN before commit succeeds. The dirty data page can wait.',
            'ثبت پیش از نوشتن: لاگ دست‌کم تا LSN این تراکنش، پیش از موفقیت COMMIT، روی دیسک می‌رود. صفحهٔ کثیف داده می‌تواند صبر کند.',
          ],
          points: [
            ['A slow log disk makes every commit slow. This is the first disk you put on fast storage.', 'Delayed durability exists and means you are willing to lose the last commits. Do not turn it on by accident.', 'Many small commits flush the log many times. One transaction around a batch of inserts is fewer flushes.', 'The client’s timeout does not roll the transaction back by itself if the request already reached the engine.'],
            ['دیسک کند لاگ، هر COMMIT را کند می‌کند. این اولین دیسکی است که باید سریع باشد.', 'Delayed durability هست و یعنی حاضرید آخرین تأییدها را از دست بدهید. تصادفی روشنش نکنید.', 'تأییدهای کوچک زیاد، لاگ را بارها می‌نویسند. یک تراکنش دور یک دسته INSERT، نوشتن کمتری است.', 'timeout کلاینت خودش تراکنش را برنمی‌گرداند اگر درخواست به موتور رسیده باشد.'],
          ],
          code: `BEGIN TRAN;
UPDATE accounts SET balance = 80 WHERE id = 1;
COMMIT; -- waits for log flush`,
        },
        {
          label: ['Checkpoint', 'نقطهٔ بررسی'],
          cost: ['Checkpoint writes dirty pages later, so crash recovery has less redo to do.', 'Checkpoint صفحه‌های کثیف را بعداً می‌نویسد تا بازیابی بعد از خرابی redo کمتری داشته باشد.'],
          note: [
            'Recovery after a crash redoes committed log from the last checkpoint and undoes transactions that had not committed. That is why the database comes back consistent.',
            'بازیابی بعد از خرابی، لاگ تأییدشده را از آخرین checkpoint دوباره اجرا می‌کند و تراکنش‌هایی را که تأیید نشده‌اند برمی‌گرداند. برای همین پایگاه‌داده سازگار بالا می‌آید.',
          ],
          points: [
            ['You almost never run CHECKPOINT yourself. The engine does.', 'A huge dirty-page set makes checkpoints long and the disk busy.', 'In the Full recovery model the log cannot be reused until it is backed up, even after a checkpoint.', 'An open transaction from yesterday holds the log from that LSN forward. Find it before the disk fills.'],
            ['تقریباً هیچ‌وقت خودتان CHECKPOINT نمی‌زنید. موتور می‌زند.', 'مجموعهٔ بزرگ صفحه‌های کثیف، checkpoint را طولانی و دیسک را مشغول می‌کند.', 'در حالت Full، لاگ تا وقتی پشتیبان گرفته نشود قابل‌استفادهٔ دوباره نیست، حتی بعد از checkpoint.', 'تراکنش بازی از دیروز، لاگ را از آن LSN به بعد نگه می‌دارد. قبل از پر شدن دیسک پیدایش کنید.'],
          ],
          code: `-- why the log file grew
SELECT name, log_reuse_wait_desc
FROM sys.databases
WHERE name = N'Shop';
-- LOG_BACKUP, ACTIVE_TRANSACTION, REPLICATION, ...`,
        },
      ]}
    />
  )
}

function BlockVisual({ i }) {
  if (i === 1) {
    return (
      <div className="ps-meter" dir="ltr">
        <div className="ps-meter__label">5,000 key locks → one table lock</div>
        <div className="ps-meter__track">
          <div className="ps-meter__bar is-bad" style={{ width: '100%' }} />
        </div>
      </div>
    )
  }
  return (
    <div className="ps-conv" dir="ltr">
      <div className="ps-page is-open">
        <span>T1 holds X · not committed · head blocker</span>
      </div>
      <div className="ps-page">
        <span>T2 waits on T1</span>
      </div>
      <div className="ps-page">
        <span>T3 waits on T2</span>
      </div>
    </div>
  )
}

function BlockingSlide() {
  return (
    <ChoiceSlide
      kicker={['Concurrency · Blocking', 'هم‌زمانی · مسدود شدن']}
      title={['A line is not a cycle', 'صف چرخه نیست']}
      lede={[
        'Deadlock is a cycle and SQL Server kills one side. Blocking is a queue. Nothing is killed. The session at the head has to commit, roll back, or be stopped by a person.',
        'بن‌بست چرخه است و SQL Server یک طرف را می‌کشد. مسدود شدن یک صف است. کسی کشته نمی‌شود. جلسهٔ سر صف باید تأیید کند، برگردد، یا یک نفر متوقفش کند.',
      ]}
      Visual={BlockVisual}
      modes={[
        {
          label: ['The queue', 'صف'],
          cost: ['T3 looks slow. T1, which has not committed, is the cause.', 'T3 کند به نظر می‌رسد. علت T1 است که تأیید نکرده.'],
          note: [
            'blocking_session_id points at who this session is waiting for. Walk it to the session whose blocker is 0. That head is the one to inspect. Do not kill the tail.',
            'blocking_session_id می‌گوید این جلسه منتظر کیست. بروید بالا تا جلسه‌ای که مسدودکننده‌اش ۰ است. همان سر صف را بررسی کنید. انتهای صف را نکشید.',
          ],
          points: [
            ['A block of seconds is normal. A block of minutes is an open transaction that did too much, or a client that went away.', 'SET LOCK_TIMEOUT makes the waiter give up. It does not fix the holder.', 'Read the holder’s query text from sys.dm_exec_sql_text before you kill it.', 'Killing a session rolls its transaction back. A large rollback can take longer than waiting.'],
            ['مسدود شدن چندثانیه‌ای عادی است. چنددقیقه‌ای یعنی تراکنش بازی که کار زیادی کرده، یا کلاینتی که رفته.', 'SET LOCK_TIMEOUT منتظر را منصرف می‌کند. نگهدارنده را درمان نمی‌کند.', 'قبل از kill، متن کوئری نگهدارنده را از sys.dm_exec_sql_text بخوانید.', 'کشتن جلسه، تراکنشش را برمی‌گرداند. بازگشت بزرگ می‌تواند از منتظر ماندن طولانی‌تر باشد.'],
          ],
          code: `SELECT session_id, blocking_session_id, wait_type, wait_time
FROM sys.dm_exec_requests
WHERE blocking_session_id <> 0;`,
        },
        {
          label: ['Escalation', 'ارتقای قفل'],
          cost: ['Thousands of key locks become one table lock. Everyone else waits on the whole table.', 'هزاران قفل کلید به یک قفل جدول تبدیل می‌شوند. بقیه منتظر کل جدول می‌مانند.'],
          note: [
            'Lock escalation protects memory. Around five thousand locks on one object, SQL Server tries to take one table lock instead. A scan, often from a missing index, is what gathers that many locks.',
            'ارتقای قفل از حافظه محافظت می‌کند. حوالی پنج هزار قفل روی یک شیء، SQL Server سعی می‌کند به‌جایش یک قفل جدول بگیرد. Scan، اغلب از ایندکس نبودن، همان چیزی است که این‌همه قفل جمع می‌کند.',
          ],
          points: [
            ['The wait type for the victims is often LCK_M_IX or LCK_M_IS on the table.', 'Fix the scan and the escalation usually disappears with it.', 'You can disable escalation on a table. You then risk lock memory instead. That is a last resort.', 'A short transaction that updates the rows it meant, through an index, rarely escalates.'],
            ['نوع انتظار قربانی‌ها اغلب LCK_M_IX یا LCK_M_IS روی جدول است.', 'Scan را درست کنید؛ ارتقا معمولاً با آن می‌رود.', 'می‌شود ارتقا را روی یک جدول خاموش کرد. آن‌وقت خطر حافظهٔ قفل را پذیرفته‌اید. این آخرین راه است.', 'تراکنش کوتاهی که از راه ایندکس همان سطرهای موردنظر را عوض می‌کند، به‌ندرت ارتقا می‌یابد.'],
          ],
          code: `-- who is escalating
SELECT resource_type, request_mode, request_status, COUNT(*)
FROM sys.dm_tran_locks
GROUP BY resource_type, request_mode, request_status;`,
        },
      ]}
    />
  )
}

function VersionVisual({ i }) {
  return (
    <div className="ps-iso" dir="ltr">
      <div className="ps-iso__tx">
        <b>{i === 2 ? 'writer' : 'T1 · writer'}</b>
        <em>{i === 0 ? 'X lock, readers do not wait' : i === 1 ? 'holds the old version for the whole transaction' : 'committed a change T2 already read'}</em>
      </div>
      <div className="ps-iso__tx is-reader">
        <b>T2 · reader</b>
        <strong className="ps-iso__num">{i === 2 ? '3960' : '100'}</strong>
        <em>{i === 2 ? 'update conflict' : 'sees the last committed version'}</em>
      </div>
    </div>
  )
}

function SnapshotSlide() {
  return (
    <ChoiceSlide
      kicker={['Concurrency · Versions', 'هم‌زمانی · نسخهٔ سطر']}
      title={['Readers do not have to block writers', 'خواننده مجبور نیست نویسنده را معطل کند']}
      lede={[
        'Row versioning keeps the old image in tempdb. Readers see that image instead of waiting on the exclusive lock. tempdb becomes part of the concurrency design.',
        'نسخه‌سازی سطر، تصویر قدیمی را در tempdb نگه می‌دارد. خواننده همان تصویر را می‌بیند به‌جای این‌که منتظر قفل انحصاری بماند. tempdb بخشی از طراحی هم‌زمانی می‌شود.',
      ]}
      Visual={VersionVisual}
      modes={[
        {
          label: ['RCSI', 'RCSI'],
          cost: ['Read committed, but the read uses a version. This is a database setting, not a session setting.', 'همان Read Committed، ولی خواندن از نسخه است. تنظیم پایگاه‌داده است، نه جلسه.'],
          note: [
            'READ_COMMITTED_SNAPSHOT ON changes the meaning of the default isolation level. Each statement sees rows as of the start of that statement. Writers and readers stop blocking each other for ordinary reads.',
            'READ_COMMITTED_SNAPSHOT روشن، معنی سطح انزوای پیش‌فرض را عوض می‌کند. هر دستور سطرها را تا شروع همان دستور می‌بیند. نویسنده و خواننده برای خواندن معمولی یکدیگر را مسدود نمی‌کنند.',
          ],
          points: [
            ['Turn it on knowing every read-committed query on that database changes behavior.', 'Triggers and code that read their own uncommitted writes in the same statement can be surprised.', 'The version store lives in tempdb. Size tempdb for it.', 'This does not stop writers from blocking other writers.'],
            ['روشن کردنش را با این آگاهی انجام دهید که هر کوئری read-committed در آن پایگاه‌داده رفتارش عوض می‌شود.', 'تریگر و کدی که در همان دستور نوشتهٔ تأییدنشدهٔ خودش را می‌خواند ممکن است غافلگیر شود.', 'انبار نسخه در tempdb است. tempdb را برایش اندازه کنید.', 'این جلوی مسدود کردن نویسنده توسط نویسندهٔ دیگر را نمی‌گیرد.'],
          ],
          code: `ALTER DATABASE Shop
  SET READ_COMMITTED_SNAPSHOT ON;
-- no session change required
-- ordinary SELECT stops taking shared locks`,
        },
        {
          label: ['Snapshot', 'اسنپ‌شات'],
          cost: ['The whole transaction sees one moment. A later write to a row it read can fail.', 'کل تراکنش یک لحظه را می‌بیند. نوشتن بعدی روی سطری که خوانده می‌تواند شکست بخورد.'],
          note: [
            'Snapshot isolation is opt-in per transaction. The first statement’s start time is the view for every later statement. If another transaction changed a row you also update, you get error 3960 instead of a silent overwrite.',
            'انزوای اسنپ‌شات را هر تراکنش خودش انتخاب می‌کند. زمان شروع دستور اول، نمای همهٔ دستورهای بعدی است. اگر تراکنش دیگری سطری را که شما هم به‌روز می‌کنید عوض کرده باشد، به‌جای بازنویسی خاموش خطای 3960 می‌گیرید.',
          ],
          points: [
            ['ALLOW_SNAPSHOT_ISOLATION must be on before any session can request it.', 'The conflict is the point. You retry the transaction.', 'Long snapshot transactions keep old versions alive and grow tempdb.', 'Do not mix snapshot reads with locks you did not mean to hold.'],
            ['ALLOW_SNAPSHOT_ISOLATION باید روشن باشد تا جلسه‌ای بتواند درخواست کند.', 'تعارض عمدی است. تراکنش را دوباره تلاش می‌کنید.', 'تراکنش اسنپ‌شات طولانی، نسخه‌های قدیمی را زنده نگه می‌دارد و tempdb را بزرگ می‌کند.', 'خواندن اسنپ‌شات را با قفل‌هایی که قصد نگه‌داشتنشان را نداشتید قاطی نکنید.'],
          ],
          code: `ALTER DATABASE Shop
  SET ALLOW_SNAPSHOT_ISOLATION ON;

SET TRANSACTION ISOLATION LEVEL SNAPSHOT;
BEGIN TRAN;
SELECT balance FROM accounts WHERE id = 1;
-- ... later update can raise 3960
COMMIT;`,
        },
        {
          label: ['tempdb', 'tempdb'],
          cost: ['Versions, hash spills, and sorts all land in tempdb. One slow tempdb slows all three.', 'نسخه‌ها، سرریز hash و sort همه در tempdb می‌نشینند. یک tempdb کند هر سه را کند می‌کند.'],
          note: [
            'tempdb is shared by every database on the instance. Version cleanup waits until the oldest snapshot transaction ends. One forgotten transaction pins the store.',
            'tempdb بین همهٔ پایگاه‌داده‌های نمونه مشترک است. پاک شدن نسخه صبر می‌کند تا قدیمی‌ترین تراکنش اسنپ‌شات تمام شود. یک تراکنش فراموش‌شده انبار را سنجاق می‌کند.',
          ],
          points: [
            ['Put tempdb on fast storage, with several equally sized files.', 'version_store_reserved_page_count in sys.dm_db_file_space_usage tells you the store is growing.', 'A spill and a version-store problem look similar from the outside: the query is suddenly slow and tempdb is busy.', 'Do not use tempdb as a place to park permanent data.'],
            ['tempdb را روی حافظهٔ سریع بگذارید، با چند فایل هم‌اندازه.', 'version_store_reserved_page_count در sys.dm_db_file_space_usage می‌گوید انبار دارد بزرگ می‌شود.', 'Spill و مشکل انبار نسخه از بیرون شبیه‌اند: کوئری ناگهان کند است و tempdb مشغول.', 'tempdb را جای دادهٔ دائمی نکنید.'],
          ],
          code: `SELECT SUM(version_store_reserved_page_count) AS version_pages
FROM sys.dm_db_file_space_usage;`,
        },
      ]}
    />
  )
}

function MaintVisual({ i }) {
  const items = [
    ['CHECKDB', 'can this database be restored and does it read clean'],
    ['UPDATE STATISTICS', 'after the load, not instead of the load'],
    ['index care', 'reorganize or rebuild from fragmentation, not from a calendar'],
  ][i]
  return (
    <div className="ps-conv" dir="ltr">
      <div className="ps-page is-root">
        <span>{items[0]}</span>
      </div>
      <p className="ps-plan__cost">{items[1]}</p>
    </div>
  )
}

function MaintSlide() {
  return (
    <ChoiceSlide
      kicker={['Survive · Maintenance', 'بقا · نگهداری']}
      title={['What you run on purpose', 'کاری که آگاهانه اجرا می‌کنید']}
      lede={[
        'An expert does not rebuild every index every night. They check that the database is intact, that statistics match the data, and that fragmentation is actually hurting a scan.',
        'متخصص هر شب همهٔ ایندکس‌ها را بازسازی نمی‌کند. بررسی می‌کند پایگاه‌داده سالم است، آمار با داده می‌خواند، و تکه‌تکه شدن واقعاً یک پیمایش را آزار می‌دهد.',
      ]}
      Visual={MaintVisual}
      modes={[
        {
          label: ['CHECKDB', 'CHECKDB'],
          cost: ['The only job that tells you a page is corrupt before a user does.', 'تنها کاری که می‌گوید یک صفحه خراب است، پیش از آن‌که کاربر بگوید.'],
          note: [
            'DBCC CHECKDB reads every page and checks allocation and constraints of the structure. It is heavy. Run it on a schedule, and also on a restored copy if production cannot take the load.',
            'DBCC CHECKDB هر صفحه را می‌خواند و تخصیص و ساختار را بررسی می‌کند. سنگین است. زمان‌بندی کنید، و اگر تولید طاقت بار را ندارد روی یک نسخهٔ بازیابی‌شده هم اجرا کنید.',
          ],
          points: [
            ['A clean CHECKDB last week plus a backup chain is a recovery plan. CHECKDB alone restores nothing.', 'PHYSICAL_ONLY is the cheaper pass when you need a frequent check.', 'Repair options that lose data are a last resort after a restore has been considered.', 'Corruption on a replica can be different from corruption on the primary. Check the copy you would fail over to.'],
            ['CHECKDB تمیز هفتهٔ پیش به‌علاوهٔ زنجیرهٔ پشتیبان، برنامهٔ بازیابی است. CHECKDB به‌تنهایی چیزی را برنمی‌گرداند.', 'PHYSICAL_ONLY بررسی ارزان‌تر است وقتی کنترل مکرر می‌خواهید.', 'گزینهٔ تعمیری که داده از دست می‌دهد، آخرین راه است بعد از این‌که بازیابی را در نظر گرفتید.', 'خرابی روی نسخه می‌تواند با خرابی روی اصلی فرق کند. نسخه‌ای را بررسی کنید که به آن سوییچ می‌کنید.'],
          ],
          code: `DBCC CHECKDB (N'Shop') WITH NO_INFOMSGS;
-- weekly, and alert if it is not clean`,
        },
        {
          label: ['Statistics', 'آمار'],
          cost: ['Auto-update is a safety net. A large load still wants an explicit update.', 'به‌روزرسانی خودکار تور نجات است. بار بزرگ همچنان به به‌روزرسانی صریح نیاز دارد.'],
          note: [
            'The maintenance task is not “update everything with full scan every hour”. It is “after this load, these stats are wrong, update those”.',
            'کار نگهداری این نیست که «هر ساعت همه‌چیز را با پیمایش کامل تازه کن». این است که «بعد از این بار، این آمار غلط است، همان را تازه کن».',
          ],
          points: [
            ['Full scan on a billion-row table can be the heaviest job you run. Sample when the histogram is stable.', 'Ascending keys (identity, datetime) fool the histogram: the next value is always beyond the last step. Trace flag and custom stats are the expert fix; inserting a dummy upper step is a known trick to understand, not a default.', 'An index rebuild updates that index’s stats. A reorganize does not.', 'Look at modification_counter in sys.dm_db_stats_properties before you update blindly.'],
            ['پیمایش کامل روی جدول میلیاردسطری می‌تواند سنگین‌ترین کار شما باشد. وقتی هیستوگرام پایدار است نمونه بگیرید.', 'کلید صعودی (identity، تاریخ) هیستوگرام را فریب می‌دهد: مقدار بعدی همیشه آن‌سوی آخرین پله است. درمان متخصص پرچم trace و آمار سفارشی است؛ پلهٔ ساختگی بالایی را بفهمید، پیش‌فرض نکنید.', 'بازسازی ایندکس آمار همان ایندکس را تازه می‌کند. REORGANIZE نه.', 'قبل از به‌روزرسانی کور، modification_counter را در sys.dm_db_stats_properties ببینید.'],
          ],
          code: `SELECT sp.stats_id, sp.modification_counter, sp.last_updated
FROM sys.stats s
CROSS APPLY sys.dm_db_stats_properties(s.object_id, s.stats_id) sp
WHERE s.object_id = OBJECT_ID(N'orders');`,
        },
        {
          label: ['Indexes', 'ایندکس‌ها'],
          cost: ['Fragmentation percent is not a reason by itself. A range scan that got slower is.', 'درصد تکه‌تکه شدن به‌خودی‌خود دلیل نیست. پیمایش بازه‌ای که کندتر شده دلیل است.'],
          note: [
            'Decide from the workload. An index used only for seeks of one key can be fragmented and still fine. An index used for big ordered scans cares.',
            'از روی بار تصمیم بگیرید. ایندکسی که فقط برای Seek یک کلید است می‌تواند تکه‌تکه باشد و همچنان خوب باشد. ایندکسی که برای پیمایش مرتب بزرگ است اهمیت می‌دهد.',
          ],
          points: [
            ['Unused indexes still cost every write. sys.dm_db_index_usage_stats shows seeks, scans, and updates.', 'A duplicate index is two trees with the same key. Drop the one nothing seeks.', 'Online rebuild needs free space in the data file roughly the size of the index.', 'Do the work in a window, and do not start a rebuild when log backups are already behind.'],
            ['ایندکس بی‌استفاده همچنان هر نوشتن را گران می‌کند. sys.dm_db_index_usage_stats تعداد seek و scan و update را نشان می‌دهد.', 'ایندکس تکراری دو درخت با یک کلید است. آن را که هیچ Seek ندارد حذف کنید.', 'بازسازی آنلاین در فایل داده حدود اندازهٔ ایندکس جا می‌خواهد.', 'کار را در یک پنجره انجام دهید و وقتی پشتیبان لاگ عقب است بازسازی را شروع نکنید.'],
          ],
          code: `SELECT i.name, s.user_seeks, s.user_scans, s.user_updates
FROM sys.dm_db_index_usage_stats s
JOIN sys.indexes i
  ON i.object_id = s.object_id AND i.index_id = s.index_id
WHERE s.database_id = DB_ID()
  AND OBJECT_NAME(s.object_id) = N'orders';`,
        },
      ]}
    />
  )
}

function SecurityVisual({ i }) {
  const text = [
    'app login → role db_reader of nothing · EXECUTE on procedures',
    "WHERE name = N'' OR 1 = 1   · the string was concatenated",
    'TDE: files on disk are encrypted · SELECT still returns plaintext',
  ][i]
  return (
    <div className="ps-page" dir="ltr">
      <span>{text}</span>
    </div>
  )
}

function SecuritySlide() {
  return (
    <ChoiceSlide
      kicker={['Survive · Security', 'بقا · امنیت']}
      title={['The account, the statement, the file', 'حساب، دستور، فایل']}
      lede={[
        'An expert stops three different leaks: a login that can do everything, a query built by gluing strings, and a disk that can be read by whoever steals it.',
        'متخصص سه نشت متفاوت را می‌بندد: ورودیی که همه‌کاره است، کوئریی که با چسباندن رشته ساخته شده، و دیسکی که هر که آن را بدزدد می‌تواند بخواند.',
      ]}
      Visual={SecurityVisual}
      modes={[
        {
          label: ['Permissions', 'دسترسی'],
          cost: ['The application login is not sa, not db_owner, and not a Windows admin.', 'ورودی برنامه sa نیست، db_owner نیست، و مدیر ویندوز نیست.'],
          note: [
            'Grant the least that works. If the app only calls procedures, grant EXECUTE on those procedures and no table rights. Ownership chaining then lets the procedure touch the tables.',
            'کمترین چیزی را بدهید که کار می‌کند. اگر برنامه فقط پروسیجر صدا می‌زند، EXECUTE همان‌ها را بدهید و حق جدول ندهید. زنجیرهٔ مالکیت بعد به پروسیجر اجازه می‌دهد جدول را لمس کند.',
          ],
          points: [
            ['A reporting login can be db_datareader. It still should not be the app’s login.', 'Deny is rarely needed if you never granted too much.', 'Server roles like sysadmin bypass every database permission. Nobody’s web app needs that.', 'Certificate signing of a procedure is how you grant a narrow server-level action without sysadmin.'],
            ['ورودی گزارش می‌تواند db_datareader باشد. باز هم نباید ورودی برنامه باشد.', 'اگر از اول زیاد نداده باشید، DENY به‌ندرت لازم است.', 'نقش سرور مثل sysadmin هر دسترسی پایگاه‌داده را دور می‌زند. هیچ برنامهٔ وبی این را لازم ندارد.', 'امضای پروسیجر با گواهی، راه دادن یک کار سطح‌سرورِ باریک است بدون sysadmin.'],
          ],
          code: `CREATE ROLE app_exec;
GRANT EXECUTE ON usp_close_order TO app_exec;
ALTER ROLE app_exec ADD MEMBER app_user;
-- no GRANT on the tables`,
        },
        {
          label: ['Injection', 'تزریق'],
          cost: ['Concatenated SQL runs whatever the user typed. A parameter does not.', 'SQL چسبانده‌شده هر چه کاربر تایپ کرده اجرا می‌کند. پارامتر نه.'],
          note: [
            'The engine does not know which part of a string was supposed to be data. sp_executesql with a typed parameter, or EF, keeps the value out of the statement text.',
            'موتور نمی‌داند کدام بخش رشته قرار بوده داده باشد. sp_executesql با پارامتر نوع‌دار، یا EF، مقدار را بیرون از متن دستور نگه می‌دارد.',
          ],
          points: [
            ['Dynamic ORDER BY and column names cannot be parameters. Whitelist them.', 'QUOTENAME is for identifiers. It is not a substitute for a value parameter.', 'A stored procedure that builds SQL by concatenation is still injectable.', 'Review the text in the plan cache. You can see the injected statement sitting there.'],
            ['ORDER BY پویا و نام ستون نمی‌توانند پارامتر باشند. فهرست سفید کنید.', 'QUOTENAME برای شناسه است. جای پارامتر مقدار را نمی‌گیرد.', 'پروسیجری که SQL را با چسباندن می‌سازد همچنان تزریق‌پذیر است.', 'متن را در کش پلن ببینید. دستور تزریق‌شده همان‌جا نشسته.'],
          ],
          code: `EXEC sp_executesql
  N'SELECT id FROM orders WHERE city = @city',
  N'@city nvarchar(80)',
  @city = @city;
-- not: WHERE city = ''' + @city + '''`,
        },
        {
          label: ['At rest', 'روی دیسک'],
          cost: ['TDE encrypts the data files and the backup. It does not hide rows from a user who can log in.', 'TDE فایل داده و پشتیبان را رمز می‌کند. سطر را از کاربری که می‌تواند وارد شود پنهان نمی‌کند.'],
          note: [
            'Transparent Data Encryption protects a stolen disk and a stolen backup. Always Encrypted protects values from the database engine itself, which means the server cannot seek or filter those columns in the usual way.',
            'رمزنگاری شفاف داده از دیسک دزدیده‌شده و پشتیبان دزدیده‌شده محافظت می‌کند. Always Encrypted مقدار را از خود موتور پایگاه‌داده هم پنهان می‌کند، یعنی سرور نمی‌تواند آن ستون‌ها را به شکل معمول Seek یا فیلتر کند.',
          ],
          points: [
            ['Back up the TDE certificate outside the server. A database you cannot decrypt is gone.', 'TDE does not replace permissions.', 'Always Encrypted is for a few columns (national id, card number), not for every column you join on.', 'Row-level security filters rows by the executing user. Test it as that user, not as dbo.'],
            ['گواهی TDE را بیرون از سرور پشتیبان بگیرید. پایگاه‌داده‌ای که نتوانید رمزگشایی کنید از دست رفته است.', 'TDE جای دسترسی را نمی‌گیرد.', 'Always Encrypted برای چند ستون است (کد ملی، شماره کارت)، نه هر ستونی که رویش JOIN می‌زنید.', 'امنیت سطح سطر، سطرها را با کاربر اجراکننده فیلتر می‌کند. با همان کاربر آزمایش کنید، نه با dbo.'],
          ],
          code: `-- TDE is a database property plus a server certificate
-- Always Encrypted is a column property the driver decrypts
-- neither one replaces:
GRANT SELECT ON v_public_orders TO report_user;`,
        },
      ]}
    />
  )
}

function HaVisual({ i }) {
  const rows = [
    ['log shipping', 'copy of logs on a delay', 'RPO = backup interval'],
    ['failover cluster', 'one copy of the data, another machine', 'protects the server, not the disk'],
    ['availability group', 'a second copy of the databases', 'sync = no data loss · async = faster'],
  ][i]
  return (
    <div className="ps-conv" dir="ltr">
      {rows.map((cell) => (
        <div key={cell} className="ps-page">
          <span>{cell}</span>
        </div>
      ))}
    </div>
  )
}

function HaSlide() {
  return (
    <ChoiceSlide
      kicker={['Survive · Architectures', 'بقا · معماری']}
      title={['Three different promises', 'سه قول متفاوت']}
      lede={[
        'High availability is not one feature. Log shipping, a failover cluster, and an availability group fail over different things and lose different amounts of data.',
        'دسترس‌پذیری بالا یک قابلیت نیست. انتقال لاگ، خوشهٔ خطاگیر، و گروه دسترس‌پذیری چیزهای متفاوتی را جابه‌جا می‌کنند و مقدار متفاوتی داده از دست می‌دهند.',
      ]}
      Visual={HaVisual}
      modes={[
        {
          label: ['Log shipping', 'انتقال لاگ'],
          cost: ['The secondary is as fresh as the last log restore. That delay is the RPO.', 'ثانویه به تازگی آخرین بازیابی لاگ است. آن تأخیر همان RPO است.'],
          note: [
            'You already take log backups. Shipping them to another server and restoring them with NORECOVERY gives you a warm copy. Failover is manual: restore the last tail, bring the database online, point the app.',
            'پشتیبان لاگ را که می‌گیرید. فرستادنش به سرور دیگر و بازیابی با NORECOVERY یک نسخهٔ گرم می‌دهد. سوییچ دستی است: آخرین دم لاگ را برگردانید، پایگاه‌داده را آنلاین کنید، برنامه را بچرخانید.',
          ],
          points: [
            ['Simple, and it works on standard editions.', 'The secondary can lag on purpose so a bad delete is not restored immediately.', 'It is not automatic. Someone, or a script you trust, does the failover.', 'The copy is a database restore. It is also how you prove the backups restore.'],
            ['ساده است و روی ویرایش استاندارد کار می‌کند.', 'ثانویه می‌تواند عمداً عقب باشد تا حذف غلط فوراً بازیابی نشود.', 'خودکار نیست. یک نفر، یا اسکریپتی که اعتماد دارید، سوییچ را انجام می‌دهد.', 'نسخه یک بازیابی پایگاه‌داده است. همان راهی است که ثابت می‌کنید پشتیبان‌ها برمی‌گردند.'],
          ],
          code: `-- primary: BACKUP LOG on a schedule
-- secondary: RESTORE LOG ... WITH NORECOVERY
-- failover: restore the tail, then WITH RECOVERY`,
        },
        {
          label: ['Cluster', 'خوشه'],
          cost: ['Another node starts the same instance. There is still one set of data files.', 'گرهٔ دیگر همان نمونه را بالا می‌آورد. هنوز یک مجموعه فایل داده هست.'],
          note: [
            'A failover cluster instance protects the machine. The data sits on shared storage. If that storage dies, both nodes are useless. Pair it with backups, and usually with an AG or log shipping, if you also need a second copy.',
            'نمونهٔ خوشهٔ خطاگیر از ماشین محافظت می‌کند. داده روی حافظهٔ مشترک است. اگر آن حافظه بمیرد هر دو گره بی‌فایده‌اند. با پشتیبان جفتش کنید، و اگر نسخهٔ دوم هم می‌خواهید معمولاً با AG یا انتقال لاگ.',
          ],
          points: [
            ['Failover can be automatic. The app connects to the cluster name, not the node name.', 'Planned failover is seconds to a minute. It is not zero.', 'Both nodes must be licensed and patched as one instance.', 'It does not give you a readable second copy. There is no second copy.'],
            ['سوییچ می‌تواند خودکار باشد. برنامه به نام خوشه وصل می‌شود، نه نام گره.', 'سوییچ برنامه‌ریزی‌شده از چند ثانیه تا یک دقیقه است. صفر نیست.', 'هر دو گره باید مثل یک نمونه مجوز و وصله داشته باشند.', 'نسخهٔ خواندنی دوم نمی‌دهد. نسخهٔ دومی وجود ندارد.'],
          ],
          code: `-- the app's server name is the cluster listener
-- not NODE1 and not NODE2
Server=shop-cluster;Database=Shop;`,
        },
        {
          label: ['Availability group', 'گروه دسترس‌پذیری'],
          cost: ['Synchronous commit: the primary waits for the secondary log. RPO is zero. Asynchronous: it does not wait.', 'تأیید همگام: اصلی منتظر لاگ ثانویه می‌ماند. RPO صفر است. ناهمگام: منتظر نمی‌ماند.'],
          note: [
            'An availability group keeps extra copies of selected databases. The listener is the name the app uses. A readable secondary is the replication pattern from the scaling slide, with a failover promise added.',
            'گروه دسترس‌پذیری نسخهٔ اضافی از پایگاه‌داده‌های انتخاب‌شده نگه می‌دارد. listener نامی است که برنامه استفاده می‌کند. ثانویهٔ خواندنی همان الگوی تکرار در اسلاید مقیاس است، با قول سوییچ.',
          ],
          points: [
            ['Sync commit adds latency to every commit. Use it when losing the last second is unacceptable.', 'Async commit is for a distant site. The last commits can be missing after a disaster.', 'Failover can leave the new primary without the jobs and logins you forgot to copy. Script them.', 'A readable secondary is not the place to read a balance you just wrote on the primary.'],
            ['تأیید همگام به هر COMMIT تأخیر اضافه می‌کند. وقتی از دست دادن ثانیهٔ آخر قبول نیست از آن استفاده کنید.', 'تأیید ناهمگام برای سایت دور است. بعد از حادثه ممکن است آخرین تأییدها نباشند.', 'سوییچ می‌تواند اصلی جدید را بدون جاب‌ها و ورودی‌هایی که کپی نکردید بالا بیاورد. اسکریپت‌شان کنید.', 'ثانویهٔ خواندنی جای خواندن موجودیی نیست که همین حالا روی اصلی نوشته‌اید.'],
          ],
          code: `-- app connects to the listener, not a node
Server=shop-ag.company.local;Database=Shop;
-- synchronous replica: RPO 0
-- asynchronous replica: can lose the tail`,
        },
      ]}
    />
  )
}

const SLIDES = [
  { act: 'I', actNameKey: 'proSqlDesign', titleEn: 'Pro SQL Map', titleFa: 'نقشهٔ SQL حرفه‌ای', Component: MapSlide },
  { act: 'I', actNameKey: 'proSqlDesign', titleEn: 'Database Design & Normalization', titleFa: 'طراحی پایگاه‌داده و نرمال‌سازی', Component: NormalizationSlide },
  { act: 'I', actNameKey: 'proSqlDesign', titleEn: 'Keys & Constraints', titleFa: 'کلید اصلی، کلید خارجی و محدودیت‌ها', Component: KeysSlide },
  { act: 'I', actNameKey: 'proSqlDesign', titleEn: 'Data Types & Conversion', titleFa: 'نوع داده و تبدیل', Component: TypesSlide },
  { act: 'II', actNameKey: 'proSqlSpeed', titleEn: 'The B-tree Index', titleFa: 'ایندکس B-tree', Component: IndexSlide },
  { act: 'II', actNameKey: 'proSqlSpeed', titleEn: 'Index Design', titleFa: 'طراحی ایندکس', Component: IndexDesignSlide },
  { act: 'II', actNameKey: 'proSqlSpeed', titleEn: 'Statistics & Cardinality', titleFa: 'آمار و تخمین سطر', Component: StatsSlide },
  { act: 'II', actNameKey: 'proSqlSpeed', titleEn: 'Query Optimization & Performance', titleFa: 'بهینه‌سازی کوئری و کارایی', Component: QuerySlide },
  { act: 'II', actNameKey: 'proSqlSpeed', titleEn: 'Join Algorithms & Spills', titleFa: 'الگوریتم JOIN و سرریز', Component: JoinsSlide },
  { act: 'II', actNameKey: 'proSqlSpeed', titleEn: 'Parameter Sniffing', titleFa: 'بو کشیدن پارامتر', Component: SniffSlide },
  { act: 'III', actNameKey: 'proSqlConcurrency', titleEn: 'The Transaction Log', titleFa: 'لاگ تراکنش', Component: WalSlide },
  { act: 'III', actNameKey: 'proSqlConcurrency', titleEn: 'Transactions, Locks & Deadlocks', titleFa: 'تراکنش، قفل و بن‌بست', Component: DeadlockSlide },
  { act: 'III', actNameKey: 'proSqlConcurrency', titleEn: 'Blocking & Lock Escalation', titleFa: 'مسدود شدن و ارتقای قفل', Component: BlockingSlide },
  { act: 'III', actNameKey: 'proSqlConcurrency', titleEn: 'Isolation Levels & Concurrency', titleFa: 'سطح انزوا و هم‌زمانی', Component: IsolationSlide },
  { act: 'III', actNameKey: 'proSqlConcurrency', titleEn: 'Row Versioning & tempdb', titleFa: 'نسخهٔ سطر و tempdb', Component: SnapshotSlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'Views, Procedures & Functions', titleFa: 'ویو، پروسیجر و تابع', Component: ObjectsSlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'Maintenance', titleFa: 'نگهداری', Component: MaintSlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'Scaling, Replication & Partitioning', titleFa: 'مقیاس، تکرار و بخش‌بندی', Component: ScaleSlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'Backup, Recovery & High Availability', titleFa: 'پشتیبان، بازیابی و دسترس‌پذیری بالا', Component: BackupSlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'HA Architectures', titleFa: 'معماری دسترس‌پذیری', Component: HaSlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'Security', titleFa: 'امنیت', Component: SecuritySlide },
  { act: 'IV', actNameKey: 'proSqlScale', titleEn: 'EF Core & the Database', titleFa: 'EF Core و ارتباط برنامه با پایگاه‌داده', Component: EfSlide },
]

export const slides = SLIDES.map((slide, i) => ({
  id: i + 1,
  act: slide.act,
  actNameKey: slide.actNameKey,
  titleEn: slide.titleEn,
  titleFa: slide.titleFa,
  Component: slide.Component,
}))
