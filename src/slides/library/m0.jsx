import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'progress',
    en: { title: 'Build a Library, Learn Django', kicker: 'Module 0 · before Django', lede: 'This course is not a Django encyclopedia. You will build a Library Management System, and every feature exists because the project needs it.' },
    fa: { title: 'یک کتابخانه بسازید، Django یاد بگیرید', kicker: 'پردهٔ ۰ · پیش از Django', lede: 'این دوره دایرةالمعارف Django نیست. یک سامانهٔ مدیریت کتابخانه می‌سازید و هر ویژگی به‌خاطر نیاز پروژه می‌آید.' },
    concept: {
      en: 'Problem → Concept → Example → Code → Run → Break → Challenge. That loop is how each module is taught.',
      fa: 'مسئله ← مفهوم ← مثال ← کد ← اجرا ← شکستن ← چالش. هر پرده با همین حلقه آموزش داده می‌شود.',
    },
  },
  {
    kind: 'cards',
    en: { title: 'The Project You Will Build', kicker: 'Library Management System', lede: 'Start tiny. Grow only when a real problem appears.' },
    fa: { title: 'پروژه‌ای که می‌سازید', kicker: 'سامانهٔ مدیریت کتابخانه', lede: 'کوچک شروع کنید. فقط وقتی مسئلهٔ واقعی پیش آمد بزرگ‌تر شوید.' },
    why: {
      en: 'A library needs books, people, and a record of who borrowed what. That is enough to learn Django’s whole request cycle.',
      fa: 'کتابخانه به کتاب، عضو و سابقهٔ امانت نیاز دارد. همین برای یادگیری کل چرخهٔ درخواست Django کافی است.',
    },
    cards: [
      { label: 'Books', en: 'List, view, add, edit, delete', fa: 'فهرست، مشاهده، افزودن، ویرایش، حذف' },
      { label: 'Members', en: 'List, add, and view a member', fa: 'فهرست، افزودن و مشاهدهٔ عضو' },
      { label: 'Borrowing', en: 'Borrow, return, history', fa: 'امانت، بازگشت، تاریخچه' },
      { label: 'Auth', en: 'Register, login, logout, roles', fa: 'ثبت‌نام، ورود، خروج، نقش‌ها' },
    ],
  },
  {
    kind: 'cards',
    en: { title: 'Python You Should Already Know', kicker: 'Prerequisites · not a Python course', lede: 'We will not reteach Python. Skim this list; if a row feels foreign, pause and review it first.' },
    fa: { title: 'Python که باید بلد باشید', kicker: 'پیش‌نیاز · این دورهٔ Python نیست', lede: 'Python را از نو درس نمی‌دهیم. اگر موردی ناآشناست، اول همان را مرور کنید.' },
    cards: [
      { label: 'variables', en: 'name = "Ada"', fa: 'name = "Ada"' },
      { label: 'list / dict', en: 'books = []; book["title"]', fa: 'books = []; book["title"]' },
      { label: 'functions', en: 'def greet(name): ...', fa: 'def greet(name): ...' },
      { label: 'classes', en: 'class Book: ...', fa: 'class Book: ...' },
      { label: 'imports', en: 'from pathlib import Path', fa: 'from pathlib import Path' },
    ],
    codeLang: 'python',
    origin: 'student',
    codeLabel: 'Comfort check',
    code: `books = [{"title": "Clean Code", "year": 2008}]\n\ndef titles(items):\n    return [b["title"] for b in items]\n\nclass Book:\n    def __init__(self, title):\n        self.title = title`,
  },
  {
    kind: 'flow',
    en: { title: 'Web Pieces You Need', kicker: 'HTML · HTTP · SQL · venv', lede: 'Django sits on top of these ideas. You do not need to be an expert — you need the mental model.' },
    fa: { title: 'قطعات وب که لازم دارید', kicker: 'HTML · HTTP · SQL · venv', lede: 'Django روی این ایده‌ها سوار است. خبره بودن لازم نیست — مدل ذهنی لازم است.' },
    steps: [
      { label: 'HTML', en: 'The browser displays HTML. Templates later generate it.', fa: 'مرورگر HTML نشان می‌دهد. بعداً template آن را می‌سازد.' },
      { label: 'HTTP', en: 'GET reads. POST changes something. A request goes to a URL.', fa: 'GET می‌خواند. POST چیزی را تغییر می‌دهد. درخواست به یک URL می‌رود.' },
      { label: 'SQL', en: 'Data lives in tables with rows and columns. Django will write SQL for you.', fa: 'داده در جدول با سطر و ستون است. Django SQL را برایتان می‌نویسد.' },
      { label: 'venv', en: 'A virtual environment isolates Django packages for this project.', fa: 'محیط مجازی بسته‌های Django را برای همین پروژه جدا می‌کند.' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'Create a Virtual Environment', kicker: '🧪 Try it', lede: 'Do this once on your machine before Module 1. Django should never be installed “into Python globally” for class work.' },
    fa: { title: 'یک محیط مجازی بسازید', kicker: '🧪 امتحان کنید', lede: 'این کار را یک‌بار پیش از پردهٔ ۱ انجام دهید. Django را برای کلاس به‌صورت سراسری نصب نکنید.' },
    steps: [
      { en: 'Create a folder: mkdir library && cd library', fa: 'پوشه بسازید: mkdir library && cd library' },
      { en: 'python -m venv .venv', fa: 'python -m venv .venv' },
      { en: 'Windows: .venv\\Scripts\\activate   ·  macOS/Linux: source .venv/bin/activate', fa: 'ویندوز: .venv\\Scripts\\activate   ·  مک/لینوکس: source .venv/bin/activate' },
      { en: 'pip install django', fa: 'pip install django' },
      { en: 'django-admin --version  → you should see a version number', fa: 'django-admin --version  → باید شمارهٔ نسخه را ببینید' },
    ],
    codeLang: 'bash',
    origin: 'student',
    codeLabel: 'Terminal',
    code: `python -m venv .venv\n# Windows\n.venv\\Scripts\\activate\n# macOS / Linux\nsource .venv/bin/activate\n\npip install django\ndjango-admin --version`,
  },
  {
    kind: 'checklist',
    en: { title: 'Are You Ready?', kicker: 'Checklist', lede: 'Check only what you can explain out loud. Honesty here saves pain later.' },
    fa: { title: 'آماده‌اید؟', kicker: 'چک‌لیست', lede: 'فقط چیزی را بزنید که می‌توانید با صدا توضیح دهید. صداقت اینجا درد بعدی را کم می‌کند.' },
    items: [
      { en: 'I can write a Python function and a small class.', fa: 'می‌توانم یک تابع و یک کلاس کوچک Python بنویسم.' },
      { en: 'I know a list is ordered and a dict maps keys to values.', fa: 'می‌دانم list مرتب است و dict کلید را به مقدار وصل می‌کند.' },
      { en: 'I know HTML is what the browser renders.', fa: 'می‌دانم مرورگر HTML را نمایش می‌دهد.' },
      { en: 'I know a URL is an address for a request.', fa: 'می‌دانم URL آدرس یک درخواست است.' },
      { en: 'I know a database stores data in tables.', fa: 'می‌دانم پایگاه‌داده داده را در جدول نگه می‌دارد.' },
      { en: 'I have a working venv and can install packages.', fa: 'venv کار می‌کند و می‌توانم بسته نصب کنم.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'When Setup Breaks', kicker: '🐛 Debug this', lede: 'Most first-day Django errors are environment errors, not Django errors.' },
    fa: { title: 'وقتی نصب خراب می‌شود', kicker: '🐛 این را دیباگ کنید', lede: 'بیشتر خطاهای روز اول محیط هستند، نه خود Django.' },
    debugEn: 'You run django-admin and Windows says it is not recognized.',
    debugFa: 'django-admin را می‌زنید و ویندوز می‌گوید پیدا نشد.',
    codeLang: 'bash',
    codeLabel: 'Symptom',
    code: `C:\\library> django-admin --version\n'django-admin' is not recognized as an internal or external command`,
    bugEn: 'The venv is not active, or you installed Django outside it. Activate .venv, then pip show django. The path should sit inside .venv.',
    bugFa: 'venv فعال نیست یا Django بیرون آن نصب شده. .venv را فعال کنید، بعد pip show django. مسیر باید داخل .venv باشد.',
  },
  {
    kind: 'checkpoint',
    moduleId: 0,
    en: { title: 'Module 0 Checkpoint', kicker: '✅ Ready to start', lede: 'You do not need to memorize Django yet. You need a working Python environment and the question: “I want to build a web app — what happens when the browser asks for a page?”' },
    fa: { title: 'ایست بازرسی پردهٔ ۰', kicker: '✅ آمادهٔ شروع', lede: 'هنوز لازم نیست Django را حفظ کنید. یک محیط Python سالم و این سؤال کافی است: «می‌خواهم وب‌اپ بسازم — وقتی مرورگر صفحه می‌خواهد چه می‌شود؟»' },
    recap: [
      { en: 'This course teaches Django by building a library app.', fa: 'این دوره Django را با ساخت اپ کتابخانه درس می‌دهد.' },
      { en: 'Python, HTML, HTTP, SQL, and venv are assumed at a basic level.', fa: 'Python، HTML، HTTP، SQL و venv در سطح پایه فرض شده‌اند.' },
      { en: 'Next: what problem Django solves, then Hello World.', fa: 'بعد: Django چه مسئله‌ای را حل می‌کند، سپس Hello World.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, '0', 'libAct0Name')
