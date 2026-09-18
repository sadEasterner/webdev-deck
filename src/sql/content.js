export const SEED_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE teachers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  specialty TEXT NOT NULL
);

CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT NOT NULL,
  score INTEGER NOT NULL CHECK (score BETWEEN 0 AND 100)
);

CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  credits INTEGER NOT NULL DEFAULT 3,
  teacher_id INTEGER,
  FOREIGN KEY (teacher_id) REFERENCES teachers(id)
);

CREATE TABLE enrollments (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  course TEXT NOT NULL,
  term TEXT NOT NULL DEFAULT '2025-fall',
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

CREATE TABLE grades (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL,
  course_id INTEGER NOT NULL,
  term TEXT NOT NULL,
  score INTEGER CHECK (score BETWEEN 0 AND 100),
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (course_id) REFERENCES courses(id)
);

INSERT INTO teachers (id, name, city, specialty) VALUES
  (1, 'Margaret', 'Tehran', 'HTML'),
  (2, 'Tim', 'Isfahan', 'CSS'),
  (3, 'Edgar', 'Tehran', 'SQL'),
  (4, 'Brendan Eich', 'Shiraz', 'JavaScript'),
  (5, 'Adrian', 'Mashhad', 'Django'),
  (6, 'Jordan', 'Tabriz', 'React');

INSERT INTO students (id, name, city, score) VALUES
  (1, 'Ada', 'Tehran', 92),
  (2, 'Linus', 'Isfahan', 67),
  (3, 'Grace', 'Tehran', 88),
  (4, 'Brendan', 'Shiraz', 74),
  (5, 'Sara', 'Mashhad', 81),
  (6, 'Navid', 'Tabriz', 59),
  (7, 'Maryam', 'Tehran', 95),
  (8, 'Reza', 'Isfahan', 73),
  (9, 'Leila', 'Shiraz', 86),
  (10, 'Omar', 'Qom', 64),
  (11, 'Yasmin', 'Mashhad', 90),
  (12, 'Kian', 'Tehran', 77),
  (13, 'Fatemeh', 'Yazd', 83),
  (14, 'Arman', 'Tabriz', 71),
  (15, 'Hana', 'Isfahan', 88),
  (16, 'Pouya', 'Shiraz', 54);

INSERT INTO courses (id, title, credits, teacher_id) VALUES
  (1, 'HTML', 3, 1),
  (2, 'CSS', 3, 2),
  (3, 'SQL', 4, 3),
  (4, 'JavaScript', 4, 4),
  (5, 'Django', 4, 5),
  (6, 'React', 4, 6),
  (7, 'Git', 2, 1),
  (8, 'Python', 3, 5);

INSERT INTO enrollments (student_id, course_id, course, term) VALUES
  (1, 1, 'HTML', '2025-fall'),
  (1, 3, 'SQL', '2025-fall'),
  (1, 7, 'Git', '2025-fall'),
  (3, 2, 'CSS', '2025-fall'),
  (3, 3, 'SQL', '2025-spring'),
  (3, 6, 'React', '2025-spring'),
  (4, 4, 'JavaScript', '2025-fall'),
  (4, 5, 'Django', '2025-spring'),
  (5, 1, 'HTML', '2025-fall'),
  (5, 2, 'CSS', '2025-fall'),
  (5, 3, 'SQL', '2025-spring'),
  (6, 8, 'Python', '2025-fall'),
  (7, 3, 'SQL', '2025-fall'),
  (7, 5, 'Django', '2025-spring'),
  (7, 6, 'React', '2025-spring'),
  (8, 1, 'HTML', '2025-fall'),
  (8, 7, 'Git', '2025-fall'),
  (9, 2, 'CSS', '2025-fall'),
  (9, 4, 'JavaScript', '2025-spring'),
  (10, 8, 'Python', '2025-fall'),
  (11, 3, 'SQL', '2025-fall'),
  (11, 5, 'Django', '2025-spring'),
  (12, 1, 'HTML', '2025-fall'),
  (12, 4, 'JavaScript', '2025-spring'),
  (12, 6, 'React', '2025-spring'),
  (13, 2, 'CSS', '2025-fall'),
  (13, 7, 'Git', '2025-fall'),
  (14, 8, 'Python', '2025-fall'),
  (14, 5, 'Django', '2025-spring'),
  (15, 3, 'SQL', '2025-fall'),
  (15, 6, 'React', '2025-spring'),
  (16, 1, 'HTML', '2025-fall');

INSERT INTO grades (student_id, course_id, term, score) VALUES
  (1, 1, '2025-fall', 95),
  (1, 3, '2025-fall', 91),
  (1, 7, '2025-fall', 88),
  (2, 4, '2025-fall', 62),
  (2, 8, '2025-fall', 70),
  (3, 2, '2025-fall', 84),
  (3, 3, '2025-spring', 90),
  (3, 6, '2025-spring', 86),
  (4, 4, '2025-fall', 71),
  (4, 5, '2025-spring', 78),
  (5, 1, '2025-fall', 82),
  (5, 2, '2025-fall', 79),
  (5, 3, '2025-spring', 85),
  (6, 8, '2025-fall', 58),
  (7, 3, '2025-fall', 97),
  (7, 5, '2025-spring', 93),
  (7, 6, '2025-spring', 91),
  (8, 1, '2025-fall', 74),
  (8, 7, '2025-fall', 80),
  (9, 2, '2025-fall', 88),
  (9, 4, '2025-spring', 84),
  (10, 8, '2025-fall', 61),
  (11, 3, '2025-fall', 92),
  (11, 5, '2025-spring', 89),
  (12, 1, '2025-fall', 76),
  (12, 4, '2025-spring', 81),
  (12, 6, '2025-spring', 79),
  (13, 2, '2025-fall', 85),
  (13, 7, '2025-fall', 90),
  (14, 8, '2025-fall', 72),
  (14, 5, '2025-spring', 68),
  (15, 3, '2025-fall', 87),
  (15, 6, '2025-spring', 90),
  (16, 1, '2025-fall', 51);

CREATE INDEX idx_students_city ON students(city);
CREATE INDEX idx_grades_student ON grades(student_id);
CREATE INDEX idx_enrollments_student ON enrollments(student_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
CREATE INDEX idx_courses_teacher ON courses(teacher_id);
`

export const DEFAULT_QUERY = `SELECT name, city, score
FROM students
WHERE score >= 80
ORDER BY score DESC;`

export const EXAMPLES = [
  {
    id: 'select-all',
    title: { en: 'Read every column', fa: 'خواندن همهٔ ستون‌ها' },
    sql: 'SELECT * FROM students;',
  },
  {
    id: 'where',
    title: { en: 'Filter with WHERE', fa: 'فیلتر با WHERE' },
    sql: `SELECT name, score
FROM students
WHERE city = 'Tehran';`,
  },
  {
    id: 'insert',
    title: { en: 'Insert a row', fa: 'درج یک سطر' },
    sql: `INSERT INTO students (name, city, score)
VALUES ('Nima', 'Qom', 79);

SELECT * FROM students;`,
  },
  {
    id: 'update',
    title: { en: 'Update with WHERE', fa: 'به‌روزرسانی با WHERE' },
    sql: `UPDATE students
SET city = 'Tabriz'
WHERE name = 'Linus';

SELECT * FROM students;`,
  },
  {
    id: 'delete',
    title: { en: 'Delete one row', fa: 'حذف یک سطر' },
    sql: `DELETE FROM students
WHERE name = 'Brendan';

SELECT * FROM students;`,
  },
  {
    id: 'inner-join',
    title: { en: 'INNER JOIN', fa: 'INNER JOIN' },
    sql: `SELECT students.name, enrollments.course, enrollments.term
FROM students
INNER JOIN enrollments
  ON students.id = enrollments.student_id
ORDER BY students.name, enrollments.term;`,
  },
  {
    id: 'join-three',
    title: { en: 'Join three tables', fa: 'JOIN سه جدول' },
    sql: `SELECT
  students.name,
  courses.title AS course,
  teachers.name AS teacher,
  enrollments.term
FROM students
INNER JOIN enrollments
  ON enrollments.student_id = students.id
INNER JOIN courses
  ON courses.id = enrollments.course_id
INNER JOIN teachers
  ON teachers.id = courses.teacher_id
ORDER BY students.name, courses.title;`,
  },
  {
    id: 'join-teachers',
    title: { en: 'Courses and teachers', fa: 'دوره‌ها و مدرس‌ها' },
    sql: `SELECT
  courses.title,
  teachers.name AS teacher,
  teachers.city,
  COUNT(grades.id) AS graded
FROM courses
JOIN teachers ON teachers.id = courses.teacher_id
LEFT JOIN grades ON grades.course_id = courses.id
GROUP BY courses.id
ORDER BY courses.title;`,
  },
  {
    id: 'left-join',
    title: { en: 'LEFT JOIN', fa: 'LEFT JOIN' },
    sql: `SELECT students.name, enrollments.course
FROM students
LEFT JOIN enrollments
  ON students.id = enrollments.student_id
ORDER BY enrollments.course IS NULL DESC, students.name;`,
  },
  {
    id: 'group',
    title: { en: 'GROUP BY + HAVING', fa: 'GROUP BY و HAVING' },
    sql: `SELECT city, COUNT(*) AS n, ROUND(AVG(score), 1) AS avg_score
FROM students
GROUP BY city
HAVING AVG(score) >= 70
ORDER BY avg_score DESC;`,
  },
  {
    id: 'subquery',
    title: { en: 'Subquery', fa: 'زیرپرس‌وجو' },
    sql: `SELECT name, score
FROM students
WHERE score > (
  SELECT AVG(score) FROM students
);`,
  },
  {
    id: 'cte',
    title: { en: 'CTE (WITH)', fa: 'CTE با WITH' },
    sql: `WITH city_avg AS (
  SELECT city, AVG(score) AS avg_score
  FROM students
  GROUP BY city
)
SELECT students.name, students.city, students.score, ROUND(city_avg.avg_score, 1) AS city_avg
FROM students
JOIN city_avg ON city_avg.city = students.city
ORDER BY students.city, students.score DESC;`,
  },
  {
    id: 'window',
    title: { en: 'Window function', fa: 'تابع پنجره‌ای' },
    sql: `SELECT
  students.name,
  courses.title,
  grades.score,
  RANK() OVER (PARTITION BY courses.title ORDER BY grades.score DESC) AS rank_in_course
FROM grades
JOIN students ON students.id = grades.student_id
JOIN courses ON courses.id = grades.course_id
ORDER BY courses.title, rank_in_course;`,
  },
  {
    id: 'case',
    title: { en: 'CASE expression', fa: 'عبارت CASE' },
    sql: `SELECT
  name,
  score,
  CASE
    WHEN score >= 90 THEN 'A'
    WHEN score >= 80 THEN 'B'
    WHEN score >= 70 THEN 'C'
    ELSE 'needs work'
  END AS letter
FROM students
ORDER BY score DESC;`,
  },
  {
    id: 'create',
    title: { en: 'Create a table', fa: 'ساخت جدول' },
    sql: `CREATE TABLE mentors (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  specialty TEXT
);

INSERT INTO mentors (name, specialty) VALUES
  ('Margaret', 'SQL'),
  ('Guido', 'Python');

SELECT * FROM mentors;`,
  },
]

export const COLUMN_TYPES = ['INTEGER', 'TEXT', 'REAL', 'NUMERIC', 'BLOB']

export const COPY = {
  en: {
    kicker: 'Practice lab',
    title: 'SQL Playground',
    subtitle: 'A real SQLite database in the browser. Write queries, add tables, and keep the help panel open.',
    run: 'Run',
    runHint: 'Ctrl/⌘ Enter',
    reset: 'Reset data',
    resetConfirm: 'Replace the database with the starter tables? Your custom tables and rows will be lost.',
    help: 'Help',
    closeHelp: 'Close help',
    tables: 'Tables',
    examples: 'Try a query',
    addTable: 'Add table',
    dropTable: 'Drop',
    dropConfirm: (name) => `Drop table ${name}? This cannot be undone.`,
    browse: 'Browse',
    rows: (n) => (Number(n) === 1 ? '1 row' : `${n} rows`),
    view: 'view',
    pk: 'PK',
    fk: 'FK',
    editorLabel: 'SQL editor',
    results: 'Results',
    noResults: 'Run a query to see rows here.',
    emptySet: 'Query ran, but returned no rows.',
    changed: (n) => `${n} row(s) changed.`,
    finished: 'Statement finished.',
    error: 'SQL error',
    loading: 'Starting SQLite…',
    loadError: 'Could not start the SQL engine.',
    schemaError: 'Could not read tables.',
    addTableTitle: 'Create a table',
    tableName: 'Table name',
    columns: 'Columns',
    colName: 'Name',
    colType: 'Type',
    colPk: 'PK',
    colNull: 'NOT NULL',
    colUnique: 'UNIQUE',
    colRef: 'References',
    colRefNone: '—',
    colDefault: 'Default',
    addColumn: 'Add column',
    createTable: 'Create table',
    cancel: 'Cancel',
    insertRow: 'Insert row',
    insert: 'Insert',
    insertHint: 'Leave a primary key blank to let SQLite assign it.',
    helpSearch: 'Search help…',
    noHelpHits: 'No help topics match that search.',
    back: 'Playground',
    engineNote: 'Engine: SQLite — the same default database Django uses.',
    invalidIdent: 'Use letters, numbers, and underscore. Start with a letter or _.',
    needColumn: 'Add at least one named column.',
    needName: 'Give the table a name.',
  },
  fa: {
    kicker: 'آزمایشگاه تمرین',
    title: 'زمین بازی SQL',
    subtitle: 'یک پایگاه‌دادهٔ واقعی SQLite در مرورگر. کوئری بنویسید، جدول بسازید، و راهنما را باز نگه دارید.',
    run: 'اجرا',
    runHint: 'Ctrl/⌘ Enter',
    reset: 'بازنشانی داده',
    resetConfirm: 'پایگاه‌داده با جدول‌های اولیه جایگزین شود؟ جدول‌ها و سطرهای سفارشی شما پاک می‌شوند.',
    help: 'راهنما',
    closeHelp: 'بستن راهنما',
    tables: 'جدول‌ها',
    examples: 'یک کوئری امتحان کنید',
    addTable: 'جدول تازه',
    dropTable: 'حذف',
    dropConfirm: (name) => `جدول ${name} حذف شود؟ این کار برگشت‌پذیر نیست.`,
    browse: 'مشاهده',
    rows: (n) => (Number(n) === 1 ? '۱ سطر' : `${n} سطر`),
    view: 'نما',
    pk: 'کلید اصلی',
    fk: 'کلید خارجی',
    editorLabel: 'ویرایشگر SQL',
    results: 'نتیجه',
    noResults: 'یک کوئری اجرا کنید تا سطرها اینجا دیده شوند.',
    emptySet: 'کوئری اجرا شد، اما سطری برنگشت.',
    changed: (n) => `${n} سطر تغییر کرد.`,
    finished: 'دستور تمام شد.',
    error: 'خطای SQL',
    loading: 'در حال راه‌اندازی SQLite…',
    loadError: 'موتور SQL شروع نشد.',
    schemaError: 'خواندن جدول‌ها ممکن نبود.',
    addTableTitle: 'ساخت جدول',
    tableName: 'نام جدول',
    columns: 'ستون‌ها',
    colName: 'نام',
    colType: 'نوع',
    colPk: 'کلید',
    colNull: 'NOT NULL',
    colUnique: 'UNIQUE',
    colRef: 'ارجاع',
    colRefNone: '—',
    colDefault: 'پیش‌فرض',
    addColumn: 'ستون تازه',
    createTable: 'ایجاد جدول',
    cancel: 'انصراف',
    insertRow: 'درج سطر',
    insert: 'درج',
    insertHint: 'کلید اصلی را خالی بگذارید تا SQLite آن را بسازد.',
    helpSearch: 'جستجو در راهنما…',
    noHelpHits: 'موضوعی با این جستجو پیدا نشد.',
    back: 'Playground',
    engineNote: 'موتور: SQLite — همان پایگاه‌دادهٔ پیش‌فرض Django.',
    invalidIdent: 'از حرف، عدد و زیرخط استفاده کنید. با حرف یا _ شروع شود.',
    needColumn: 'دست‌کم یک ستون نام‌دار اضافه کنید.',
    needName: 'برای جدول یک نام بگذارید.',
  },
}

export const HELP_SECTIONS = [
  {
    id: 'playground',
    title: { en: 'How this playground works', fa: 'این زمین بازی چگونه کار می‌کند' },
    body: {
      en: [
        'This page runs SQLite inside your browser. Nothing is sent to a server. Tables you create and rows you change stay in this browser until you hit Reset data.',
        'Type SQL on the left, press Run or Ctrl/⌘ Enter. Several statements in one editor are allowed; end each with a semicolon.',
        'The starter schema matches the SQL lesson (Ada, Linus, Grace, Brendan) and adds more students, a teachers table, extra courses, and two terms of enrollments and grades.',
      ],
      fa: [
        'این صفحه SQLite را داخل مرورگر اجرا می‌کند. چیزی به سرور فرستاده نمی‌شود. جدول‌ها و سطرهایی که می‌سازید تا وقتی «بازنشانی داده» نزنید در همین مرورگر می‌مانند.',
        'SQL را بنویسید و Run یا Ctrl/⌘ Enter را بزنید. چند دستور در یک ویرایشگر مجاز است؛ هر کدام را با Semicolon تمام کنید.',
        'طرح اولیه با درس SQL یکی است (Ada، Linus، Grace، Brendan) و دانشجوهای بیشتر، جدول teachers، دوره‌های تازه، و دو ترم ثبت‌نام و نمره را هم دارد.',
      ],
    },
  },
  {
    id: 'what',
    title: { en: 'What SQL is', fa: 'SQL چیست' },
    body: {
      en: [
        'SQL is the language apps use to ask a database questions and to change stored rows. The app is not the source of truth; the tables are.',
        'You write statements. The engine returns a result table, or reports how many rows changed. Django’s default database is SQLite, so this lab matches what you will meet in the backend acts.',
      ],
      fa: [
        'SQL زبانی است که برنامه‌ها با آن از پایگاه‌داده سؤال می‌پرسند و سطرها را تغییر می‌دهند. منبع حقیقت رابط کاربری نیست؛ جدول‌ها هستند.',
        'شما دستور می‌نویسید. موتور یک جدول نتیجه برمی‌گرداند یا می‌گوید چند سطر عوض شد. پایگاه‌دادهٔ پیش‌فرض Django همان SQLite است، پس این آزمایشگاه با پرده‌های بک‌اند یکی است.',
      ],
    },
    code: `-- App asks, database answers\nSELECT name, city FROM students;`,
  },
  {
    id: 'model',
    title: { en: 'Tables, rows, columns', fa: 'جدول، سطر، ستون' },
    body: {
      en: [
        'A table is a named grid. Each row is one entity (one student). Each column is one attribute (name, city, score).',
        'A cell is the intersection: row 1, column name → Ada. Queries never “loop” like JavaScript; they describe the set of rows you want.',
      ],
      fa: [
        'جدول یک شبکهٔ نام‌دار است. هر سطر یک موجودیت است (یک دانشجو). هر ستون یک ویژگی است (نام، شهر، نمره).',
        'سلول محل برخورد است: سطر ۱، ستون name ← Ada. کوئری مثل جاوااسکریپت حلقه نمی‌زند؛ مجموعه‌ای از سطرها را توصیف می‌کند.',
      ],
    },
  },
  {
    id: 'types',
    title: { en: 'SQLite types', fa: 'نوع‌های SQLite' },
    body: {
      en: [
        'SQLite uses type affinities, not rigid columns like PostgreSQL. Common affinities: INTEGER, TEXT, REAL, NUMERIC, BLOB.',
        'Store dates as TEXT in ISO form (2025-09-18) unless you have a reason not to. Booleans are usually 0 and 1. NULL means “unknown”, not empty string.',
      ],
      fa: [
        'SQLite به‌جای ستون‌های سخت‌گیرانهٔ PostgreSQL از affinity استفاده می‌کند. نوع‌های رایج: INTEGER، TEXT، REAL، NUMERIC، BLOB.',
        'تاریخ را معمولاً به‌صورت TEXT با شکل ISO نگه دارید (2025-09-18). مقدار بولی معمولاً ۰ و ۱ است. NULL یعنی «نامعلوم»، نه رشتهٔ خالی.',
      ],
    },
    code: `CREATE TABLE demo (
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  price REAL,
  created_at TEXT
);`,
  },
  {
    id: 'create',
    title: { en: 'CREATE TABLE', fa: 'CREATE TABLE' },
    body: {
      en: [
        'Name the table and list columns with a type and constraints. Constraints are rules the engine enforces on every write.',
        'Use the Add table button for a form, or write CREATE TABLE yourself. Identifiers should be letters, digits, and underscore.',
      ],
      fa: [
        'جدول را نام بگذارید و ستون‌ها را با نوع و قید بنویسید. قیدها قانون‌هایی هستند که موتور هنگام نوشتن اعمال می‌کند.',
        'از دکمهٔ «جدول تازه» یا خود CREATE TABLE استفاده کنید. شناسه‌ها بهتر است حرف، رقم و زیرخط باشند.',
      ],
    },
    code: `CREATE TABLE mentors (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  specialty TEXT UNIQUE
);`,
  },
  {
    id: 'alter',
    title: { en: 'ALTER TABLE and DROP TABLE', fa: 'ALTER TABLE و DROP TABLE' },
    body: {
      en: [
        'ALTER TABLE … ADD COLUMN adds a new attribute. SQLite’s ALTER is limited: you cannot freely drop or rename columns in older patterns; recreate the table if the shape must change a lot.',
        'DROP TABLE removes the table and its rows. There is no undo except Reset data (which restores the starter set, not a snapshot of your last edit).',
      ],
      fa: [
        'ALTER TABLE … ADD COLUMN یک ویژگی تازه اضافه می‌کند. ALTER در SQLite محدود است؛ اگر شکل جدول خیلی عوض شود جدول را از نو بسازید.',
        'DROP TABLE جدول و سطرهایش را حذف می‌کند. بازگشتی جز «بازنشانی داده» نیست (و آن مجموعهٔ اولیه را برمی‌گرداند، نه آخرین ویرایش شما).',
      ],
    },
    code: `ALTER TABLE students ADD COLUMN email TEXT;\n-- DROP TABLE mentors;`,
  },
  {
    id: 'select',
    title: { en: 'SELECT', fa: 'SELECT' },
    body: {
      en: [
        'SELECT names the columns you want. FROM names the table. * means every column — fine while exploring, too wide in an API.',
        'AS renames a column in the result only; it does not change the stored table.',
      ],
      fa: [
        'SELECT ستون‌های خواسته‌شده را نام می‌برد. FROM جدول را. * یعنی همهٔ ستون‌ها — برای کاوش خوب است، برای API زیادی پهن است.',
        'AS فقط نام ستون را در نتیجه عوض می‌کند؛ جدول ذخیره‌شده تغییر نمی‌کند.',
      ],
    },
    code: `SELECT name AS student, score\nFROM students;`,
  },
  {
    id: 'where',
    title: { en: 'WHERE and operators', fa: 'WHERE و عملگرها' },
    body: {
      en: [
        'WHERE keeps rows that make a condition true. Compare with = != <> < <= > >=. Combine with AND, OR, and NOT. Parentheses control order.',
        'Text is case-sensitive in SQLite unless you COLLATE NOCASE. Strings use single quotes: city = \'Tehran\'. Double quotes are for identifiers.',
      ],
      fa: [
        'WHERE سطرهایی را نگه می‌دارد که شرط برایشان درست باشد. مقایسه: = != <> < <= > >=. ترکیب با AND، OR و NOT. پرانتز ترتیب را مشخص می‌کند.',
        'متن در SQLite به بزرگی حروف حساس است مگر COLLATE NOCASE. رشته با نقل‌قول تکی: city = \'Tehran\'. نقل‌قول دوتایی برای شناسه است.',
      ],
    },
    code: `SELECT name, score
FROM students
WHERE city = 'Tehran' AND score >= 80;`,
  },
  {
    id: 'null-like',
    title: { en: 'NULL, LIKE, IN, BETWEEN', fa: 'NULL، LIKE، IN، BETWEEN' },
    body: {
      en: [
        'NULL is unknown. Never write = NULL; use IS NULL or IS NOT NULL. Any comparison with NULL yields unknown, so the row drops out of WHERE.',
        'LIKE uses % (any run of characters) and _ (one character). IN tests membership. BETWEEN is inclusive on both ends.',
      ],
      fa: [
        'NULL یعنی نامعلوم. هرگز = NULL ننویسید؛ از IS NULL یا IS NOT NULL استفاده کنید. مقایسه با NULL نتیجهٔ نامعلوم می‌دهد و سطر از WHERE خارج می‌شود.',
        'LIKE از % (هر تعداد نویسه) و _ (یک نویسه) استفاده می‌کند. IN عضویت را می‌سنجد. BETWEEN هر دو انتها را شامل می‌شود.',
      ],
    },
    code: `SELECT name FROM students
WHERE city LIKE 'T%'
   OR city IN ('Shiraz', 'Isfahan')
   OR score BETWEEN 70 AND 89;`,
  },
  {
    id: 'order',
    title: { en: 'ORDER BY, LIMIT, DISTINCT', fa: 'ORDER BY، LIMIT، DISTINCT' },
    body: {
      en: [
        'ORDER BY sorts the result, not the stored table. ASC is default; DESC reverses. LIMIT n keeps n rows; OFFSET skips rows (useful for pages).',
        'DISTINCT removes duplicate result rows. It is not a substitute for GROUP BY when you need aggregates.',
      ],
      fa: [
        'ORDER BY نتیجه را مرتب می‌کند، نه جدول ذخیره‌شده را. پیش‌فرض ASC است؛ DESC وارونه می‌کند. LIMIT n تا سطر نگه می‌دارد؛ OFFSET سطر رد می‌کند.',
        'DISTINCT سطرهای تکراری نتیجه را حذف می‌کند. وقتی به تجمیع نیاز دارید جایگزین GROUP BY نیست.',
      ],
    },
    code: `SELECT DISTINCT city FROM students ORDER BY city;\nSELECT name, score FROM students ORDER BY score DESC LIMIT 2;`,
  },
  {
    id: 'insert',
    title: { en: 'INSERT', fa: 'INSERT' },
    body: {
      en: [
        'INSERT INTO names the table. List columns, then VALUES. If you omit an INTEGER PRIMARY KEY, SQLite fills it. You can also insert with the form under a selected table.',
        'Insert several rows in one statement with extra value lists, or run multiple INSERTs separated by semicolons.',
      ],
      fa: [
        'INSERT INTO جدول را نام می‌برد. ستون‌ها را فهرست کنید، سپس VALUES. اگر INTEGER PRIMARY KEY را ننویسید SQLite آن را پر می‌کند. از فرم زیر جدول انتخاب‌شده هم می‌توانید درج کنید.',
        'چند سطر را در یک دستور با چند فهرست مقدار درج کنید، یا چند INSERT را با Semicolon جدا کنید.',
      ],
    },
    code: `INSERT INTO students (name, city, score)
VALUES ('Nima', 'Qom', 79);`,
  },
  {
    id: 'update',
    title: { en: 'UPDATE', fa: 'UPDATE' },
    body: {
      en: [
        'UPDATE table SET column = value WHERE condition. The WHERE is not optional in real work: without it, every row changes.',
        'You can SET several columns at once: SET city = \'Qom\', score = 80.',
      ],
      fa: [
        'UPDATE table SET column = value WHERE condition. در کار واقعی WHERE اختیاری نیست: بدون آن همهٔ سطرها عوض می‌شوند.',
        'می‌توان چند ستون را با هم SET کرد: SET city = \'Qom\', score = 80.',
      ],
    },
    code: `UPDATE students
SET city = 'Tabriz'
WHERE name = 'Linus';`,
  },
  {
    id: 'delete',
    title: { en: 'DELETE', fa: 'DELETE' },
    body: {
      en: [
        'DELETE FROM table WHERE condition removes matching rows. DELETE FROM table; with no WHERE empties the table. DROP TABLE removes the table itself.',
        'If foreign keys are on (they are here), you cannot delete a parent row that still has children unless you change those children first.',
      ],
      fa: [
        'DELETE FROM table WHERE condition سطرهای مطابق را حذف می‌کند. بدون WHERE جدول خالی می‌شود. DROP TABLE خود جدول را برمی‌دارد.',
        'اگر کلید خارجی روشن باشد (اینجا هست)، نمی‌توانید سطر والدی را که هنوز فرزند دارد حذف کنید مگر اول فرزندها را عوض کنید.',
      ],
    },
    code: `DELETE FROM enrollments WHERE student_id = 4;\nDELETE FROM students WHERE id = 4;`,
  },
  {
    id: 'keys',
    title: { en: 'Primary and foreign keys', fa: 'کلید اصلی و خارجی' },
    body: {
      en: [
        'A PRIMARY KEY uniquely identifies a row. In SQLite, INTEGER PRIMARY KEY is also the rowid. UNIQUE is similar but you may have several unique columns.',
        'A FOREIGN KEY says this column points at another table’s key. enrollments.student_id → students.id. That is how related data stays consistent.',
      ],
      fa: [
        'PRIMARY KEY سطر را یکتا می‌کند. در SQLite مقدار INTEGER PRIMARY KEY همان rowid است. UNIQUE شبیه است اما می‌توان چند ستون یکتا داشت.',
        'FOREIGN KEY می‌گوید این ستون به کلید جدول دیگری اشاره می‌کند. enrollments.student_id ← students.id. دادهٔ مرتبط این‌طور سازگار می‌ماند.',
      ],
    },
    code: `-- students.id is the primary key
-- enrollments.student_id → students.id
-- enrollments.course_id → courses.id
-- courses.teacher_id → teachers.id`,
  },
  {
    id: 'join',
    title: { en: 'JOIN', fa: 'JOIN' },
    body: {
      en: [
        'JOIN combines tables using a match condition, usually key = key. INNER JOIN keeps only rows that match on both sides. LEFT JOIN keeps every left row; missing right sides become NULL. Linus has no enrollments, so a LEFT JOIN shows him with a NULL course.',
        'Chain joins to walk foreign keys: students → enrollments.student_id, enrollments.course_id → courses.id, courses.teacher_id → teachers.id. CROSS JOIN is every combination. SQLite also supports RIGHT JOIN and FULL OUTER JOIN here. Prefer INNER or LEFT until you need the others.',
      ],
      fa: [
        'JOIN جدول‌ها را با شرط تطبیق ترکیب می‌کند، معمولاً کلید = کلید. INNER فقط سطرهای جور را نگه می‌دارد. LEFT همهٔ سطرهای چپ را نگه می‌دارد؛ سمت راست ناموجود NULL می‌شود. لینوس ثبت‌نام ندارد، پس LEFT JOIN برای او course را NULL می‌گذارد.',
        'JOIN را زنجیره کنید تا کلید خارجی را دنبال کنید: students ← enrollments.student_id، enrollments.course_id ← courses.id، courses.teacher_id ← teachers.id. CROSS JOIN همهٔ ترکیب‌هاست. این موتور RIGHT و FULL OUTER را هم دارد.',
      ],
    },
    code: `SELECT students.name, courses.title AS course, teachers.name AS teacher
FROM students
INNER JOIN enrollments ON enrollments.student_id = students.id
INNER JOIN courses ON courses.id = enrollments.course_id
INNER JOIN teachers ON teachers.id = courses.teacher_id;`,
  },
  {
    id: 'group',
    title: { en: 'GROUP BY, aggregates, HAVING', fa: 'GROUP BY، تجمیع، HAVING' },
    body: {
      en: [
        'Aggregates collapse rows: COUNT, SUM, AVG, MIN, MAX. GROUP BY splits the table into buckets (for example one bucket per city) and aggregates each bucket.',
        'WHERE filters rows before grouping. HAVING filters groups after. You cannot put AVG(score) > 80 in WHERE; that belongs in HAVING.',
      ],
      fa: [
        'توابع تجمیعی سطرها را جمع می‌کنند: COUNT، SUM، AVG، MIN، MAX. GROUP BY جدول را به سطل‌ها تقسیم می‌کند (مثلاً هر شهر) و هر سطل را تجمیع می‌کند.',
        'WHERE قبل از گروه‌بندی فیلتر می‌کند. HAVING بعد از آن گروه‌ها را. نمی‌توانید AVG(score) > 80 را در WHERE بگذارید؛ جایش HAVING است.',
      ],
    },
    code: `SELECT city, COUNT(*) AS n, ROUND(AVG(score), 1) AS avg_score
FROM students
GROUP BY city
HAVING AVG(score) >= 70;`,
  },
  {
    id: 'subquery',
    title: { en: 'Subqueries', fa: 'زیرپرس‌وجو' },
    body: {
      en: [
        'A subquery is a SELECT inside another statement. Use it in WHERE (score > (SELECT AVG(score) FROM students)), in FROM (a derived table), or in SELECT as a scalar.',
        'EXISTS (SELECT 1 FROM enrollments WHERE student_id = students.id) is true when at least one matching row exists. IN (SELECT …) tests membership of a set.',
      ],
      fa: [
        'زیرپرس‌وجو یک SELECT داخل دستور دیگر است. در WHERE، در FROM (جدول مشتق) یا به‌عنوان مقدار در SELECT به کار می‌رود.',
        'EXISTS وقتی درست است که دست‌کم یک سطر مطابق باشد. IN عضویت در یک مجموعه را می‌سنجد.',
      ],
    },
    code: `SELECT name, score FROM students
WHERE score > (SELECT AVG(score) FROM students);`,
  },
  {
    id: 'set',
    title: { en: 'UNION, INTERSECT, EXCEPT', fa: 'UNION، INTERSECT، EXCEPT' },
    body: {
      en: [
        'These stack result sets that have the same number of columns and compatible types. UNION removes duplicates; UNION ALL keeps them. INTERSECT is rows in both; EXCEPT is rows in the first but not the second.',
      ],
      fa: [
        'این‌ها مجموعه‌نتیجه‌هایی با تعداد ستون یکسان و نوع سازگار را روی هم می‌گذارند. UNION تکراری را حذف می‌کند؛ UNION ALL نگه می‌دارد. INTERSECT اشتراک است؛ EXCEPT سطرهای اول بدون دوم.',
      ],
    },
    code: `SELECT city FROM students
UNION
SELECT 'Qom';`,
  },
  {
    id: 'case',
    title: { en: 'CASE', fa: 'CASE' },
    body: {
      en: [
        'CASE maps values to labels inside a query. It is the SQL version of if / else. Searched CASE uses WHEN condition THEN result; simple CASE compares one expression to values.',
      ],
      fa: [
        'CASE مقدارها را داخل کوئری به برچسب تبدیل می‌کند. نسخهٔ SQL همان if / else است. حالت شرطی: WHEN condition THEN result.',
      ],
    },
    code: `SELECT name,
  CASE
    WHEN score >= 90 THEN 'A'
    WHEN score >= 80 THEN 'B'
    ELSE 'C+'
  END AS letter
FROM students;`,
  },
  {
    id: 'cte',
    title: { en: 'WITH (CTE)', fa: 'WITH (CTE)' },
    body: {
      en: [
        'A common table expression names a subquery for the rest of the statement. Use WITH when a nested subquery would be hard to read, or when you need the same sub-result twice.',
        'WITH RECURSIVE walks a tree or sequence (for example generating numbers, or walking a parent_id column). Start simple before using recursion.',
      ],
      fa: [
        'CTE به یک زیرپرس‌وجو برای بقیهٔ دستور نام می‌دهد. وقتی تودرتو خواندنش سخت است یا همان نتیجه را دو بار لازم دارید از WITH استفاده کنید.',
        'WITH RECURSIVE روی درخت یا دنباله راه می‌رود. قبل از بازگشتی، حالت ساده را یاد بگیرید.',
      ],
    },
    code: `WITH city_avg AS (
  SELECT city, AVG(score) AS avg_score FROM students GROUP BY city
)
SELECT * FROM city_avg;`,
  },
  {
    id: 'window',
    title: { en: 'Window functions', fa: 'توابع پنجره‌ای' },
    body: {
      en: [
        'Window functions compute across related rows without collapsing them the way GROUP BY does. You still see every grade, plus a rank or a running average beside it.',
        'OVER (PARTITION BY course ORDER BY score DESC) is the usual shape. RANK, DENSE_RANK, ROW_NUMBER, LAG, LEAD, SUM() OVER are the ones you will meet first.',
      ],
      fa: [
        'توابع پنجره‌ای روی سطرهای مرتبط حساب می‌کنند بدون اینکه مثل GROUP BY آن‌ها را جمع کنند. هر نمره می‌ماند، به‌علاوهٔ رتبه یا میانگین جاری.',
        'شکل رایج: OVER (PARTITION BY course ORDER BY score DESC). RANK، DENSE_RANK، ROW_NUMBER، LAG، LEAD و SUM() OVER اولین‌هایی هستند که می‌بینید.',
      ],
    },
    code: `SELECT name, score,
  RANK() OVER (ORDER BY score DESC) AS rank
FROM students;`,
  },
  {
    id: 'index',
    title: { en: 'Indexes', fa: 'ایندکس' },
    body: {
      en: [
        'An index is a lookup structure on a column (or several). Filters and joins on that column become faster; writes become a little slower because the index must update.',
        'PRIMARY KEY and UNIQUE already create indexes. Add more with CREATE INDEX only when a query is slow on a large table. The starter data already indexes students.city.',
      ],
      fa: [
        'ایندکس ساختار جستجو روی یک یا چند ستون است. فیلتر و JOIN روی آن ستون سریع‌تر می‌شود؛ نوشتن کمی کندتر، چون ایندکس هم باید به‌روز شود.',
        'PRIMARY KEY و UNIQUE خودشان ایندکس می‌سازند. ایندکس تازه فقط وقتی اضافه کنید که کوئری روی جدول بزرگ کند باشد. دادهٔ اولیه روی students.city ایندکس دارد.',
      ],
    },
    code: `CREATE INDEX idx_students_score ON students(score);\nEXPLAIN QUERY PLAN SELECT * FROM students WHERE city = 'Tehran';`,
  },
  {
    id: 'tx',
    title: { en: 'Transactions', fa: 'تراکنش' },
    body: {
      en: [
        'BEGIN starts a transaction. COMMIT keeps every statement since BEGIN. ROLLBACK undoes them. Use this when several writes must succeed together or not at all.',
        'If you BEGIN and then hit an error, ROLLBACK before trying again. This playground runs your whole editor contents as one batch; a failed statement stops the rest of that run.',
      ],
      fa: [
        'BEGIN تراکنش را شروع می‌کند. COMMIT همهٔ دستورها از BEGIN را نگه می‌دارد. ROLLBACK آن‌ها را برمی‌گرداند. وقتی چند نوشتن باید با هم موفق شوند از تراکنش استفاده کنید.',
        'اگر BEGIN کردید و خطا خوردید، قبل از تلاش دوباره ROLLBACK کنید. این زمین بازی کل ویرایشگر را یک دسته اجرا می‌کند؛ دستور شکست‌خورده بقیهٔ آن اجرا را متوقف می‌کند.',
      ],
    },
    code: `BEGIN;
UPDATE students SET score = score + 1 WHERE city = 'Tehran';
-- ROLLBACK;
COMMIT;`,
  },
  {
    id: 'view',
    title: { en: 'Views', fa: 'نما (VIEW)' },
    body: {
      en: [
        'A view is a named SELECT stored in the schema. Query it like a table. It does not copy the data; it recomputes when you read it. Useful for a join you keep writing.',
      ],
      fa: [
        'نما یک SELECT نام‌دار در طرح است. مثل جدول از آن کوئری بگیرید. داده را کپی نمی‌کند؛ هنگام خواندن دوباره حساب می‌شود. برای JOIN تکراری مفید است.',
      ],
    },
    code: `CREATE VIEW tehran_students AS
SELECT name, score FROM students WHERE city = 'Tehran';
SELECT * FROM tehran_students;`,
  },
  {
    id: 'functions',
    title: { en: 'Useful functions', fa: 'توابع پرکاربرد' },
    body: {
      en: [
        'Strings: length, lower, upper, substr, trim, replace, || (concatenate). Numbers: abs, round, min, max. NULL helpers: coalesce(a, b) returns the first non-null.',
        'Dates stored as TEXT work with date(), time(), datetime(), and strftime(\'%Y-%m\', created_at).',
      ],
      fa: [
        'رشته: length، lower، upper، substr، trim، replace و || برای چسباندن. عدد: abs، round، min، max. coalesce اولین مقدار غیر NULL را برمی‌گرداند.',
        'تاریخ متنی با date()، time()، datetime() و strftime(\'%Y-%m\', created_at) کار می‌کند.',
      ],
    },
    code: `SELECT name || ' · ' || city AS label,
       coalesce(city, 'unknown') AS city
FROM students;`,
  },
  {
    id: 'errors',
    title: { en: 'Common errors', fa: 'خطاهای رایج' },
    body: {
      en: [
        'no such table / no such column: typo or you dropped the table. Check the sidebar.',
        'UNIQUE / PRIMARY KEY constraint: that key already exists. FOREIGN KEY constraint: the parent id is missing, or you are deleting a parent that still has children.',
        'syntax error: often a missing comma, a string in double quotes, or a trailing comma before ). SQLite messages point at the token it did not expect.',
        'In an app, never glue user text into SQL. Use placeholders (Django: Model.objects.filter, or cursor.execute with params). Concatenating strings is how SQL injection starts.',
      ],
      fa: [
        'no such table / no such column: غلط املایی یا جدول حذف شده. نوار کناری را ببینید.',
        'قید UNIQUE / PRIMARY KEY: آن کلید از قبل هست. قید FOREIGN KEY: شناسهٔ والد نیست، یا والدی را حذف می‌کنید که هنوز فرزند دارد.',
        'syntax error: غالباً ویرگول جاافتاده، رشته با نقل‌قول دوتایی، یا ویرگول اضافه قبل از ). پیام SQLite به نشانه‌ای که انتظار نداشته اشاره می‌کند.',
        'در برنامه هرگز متن کاربر را به SQL نچسبانید. از placeholder استفاده کنید (Django: ORM یا execute با پارامتر). چسباندن رشته شروع SQL injection است.',
      ],
    },
  },
  {
    id: 'practice',
    title: { en: 'A path through the lab', fa: 'مسیر تمرین' },
    body: {
      en: [
        '1) SELECT names. 2) Filter Tehran. 3) INSERT one student. 4) INNER JOIN students to enrollments. 5) LEFT JOIN and notice who has no course.',
        '6) GROUP BY city. 7) Subquery for above-average scores. 8) Create your own table and insert into it. 9) Join grades to courses and RANK scores. 10) Wrap two writes in BEGIN / COMMIT.',
      ],
      fa: [
        '۱) نام‌ها را SELECT کنید. ۲) تهران را فیلتر کنید. ۳) یک دانشجو INSERT کنید. ۴) students را با INNER JOIN به enrollments وصل کنید. ۵) LEFT JOIN و ببینید چه کسی دوره ندارد.',
        '۶) GROUP BY روی شهر. ۷) زیرپرس‌وجو برای نمرهٔ بالاتر از میانگین. ۸) جدول خودتان را بسازید و در آن درج کنید. ۹) grades را به courses وصل کنید و RANK بزنید. ۱۰) دو نوشتن را در BEGIN / COMMIT بگذارید.',
      ],
    },
  },
  {
    id: 'keys-shortcuts',
    title: { en: 'Shortcuts and starter tables', fa: 'میانبرها و جدول‌های اولیه' },
    body: {
      en: [
        'Run: Ctrl/⌘ Enter. Help: the Help button. Reset data restores teachers, students, courses, enrollments, and grades — including Ada, Linus, Grace, and Brendan from the SQL slides.',
        'teachers(id, name, city, specialty). students(id, name, city, score). courses(id, title, credits, teacher_id). enrollments(student_id, course_id, course, term). grades(student_id, course_id, term, score).',
      ],
      fa: [
        'اجرا: Ctrl/⌘ Enter. راهنما: دکمهٔ Help. بازنشانی، teachers، students، courses، enrollments و grades را برمی‌گرداند — از جمله Ada، Linus، Grace و Brendan اسلایدهای SQL.',
        'teachers(id, name, city, specialty). students(id, name, city, score). courses(id, title, credits, teacher_id). enrollments(student_id, course_id, course, term). grades(student_id, course_id, term, score).',
      ],
    },
  },
]
