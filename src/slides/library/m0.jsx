import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'Build a Library, Learn Django',
      kicker: 'Module 0 · 1 of 5 · before Django',
      lede: 'This is not a Django encyclopedia. You will build a Library Management System. Every feature appears only when the project needs it.',
    },
    fa: {
      title: 'با ساخت کتابخانه، جنگو یاد بگیرید',
      kicker: 'فصل ۰ · ۱ از ۵ · پیش از جنگو',
      lede: 'این دوره فرهنگ لغت جنگو نیست. یک سامانهٔ واقعی کتابخانه می‌سازید. هر قابلیت فقط وقتی می‌آید که پروژه به آن نیاز داشته باشد.',
    },
    sections: [
      {
        type: 'concept',
        en: 'Problem → Concept → Code → Run → Break → Challenge. That loop is how each module is taught.',
        fa: 'مسئله ← مفهوم ← کد ← اجرا ← عیب‌یابی ← تمرین. هر فصل را با همین چرخه پیش می‌بریم.',
      },
      {
        type: 'cards',
        cards: [
          { label: 'Books', en: 'List, view, add, edit, delete', fa: 'فهرست، مشاهده، افزودن، ویرایش، حذف' },
          { label: 'Members', en: 'List, add, detail', fa: 'فهرست، افزودن، جزئیات' },
          { label: 'Borrowing', en: 'Borrow, return, history', fa: 'امانت، بازگشت، تاریخچه' },
          { label: 'Auth', en: 'Register, login, logout, roles', fa: 'ثبت‌نام، ورود، خروج، نقش‌ها' },
        ],
      },
      { type: 'progress' },
    ],
  },
  {
    en: {
      title: 'What You Should Already Know',
      kicker: 'Module 0 · 2 of 5 · prerequisites',
      lede: 'We will not reteach Python. Skim this list. If a row feels foreign, pause and review it first.',
    },
    fa: {
      title: 'از پیش چه باید بلد باشید',
      kicker: 'فصل ۰ · ۲ از ۵ · پیش‌نیاز',
      lede: 'پایتون را از صفر درس نمی‌دهیم. اگر موردی برایتان غریبه است، همان را اول مرور کنید.',
    },
    sections: [
      {
        type: 'why',
        en: 'Django sits on Python, HTML, HTTP, SQL, and a virtual environment. You need the mental model — not expertise.',
        fa: 'جنگو روی پایتون، HTML، HTTP، SQL و محیط مجازی سوار است. تصویر کلی کافی است؛ متخصص بودن لازم نیست.',
      },
      {
        type: 'cards',
        cards: [
          { label: 'Python', en: 'variables, list/dict, functions, classes, imports', fa: 'متغیر، list/dict، تابع، کلاس، import' },
          { label: 'HTML', en: 'what the browser renders', fa: 'آنچه مرورگر نمایش می‌دهد' },
          { label: 'HTTP', en: 'GET reads · POST changes · URL is an address', fa: 'GET می‌خواند · POST تغییر می‌دهد · URL آدرس است' },
          { label: 'SQL', en: 'tables, rows, columns', fa: 'جدول، سطر، ستون' },
          { label: 'venv', en: 'isolates packages for this project', fa: 'بسته‌های این پروژه را جدا می‌کند' },
        ],
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'Comfort check',
        code: `books = [{"title": "Clean Code", "year": 2008}]\n\ndef titles(items):\n    return [b["title"] for b in items]\n\nclass Book:\n    def __init__(self, title):\n        self.title = title`,
      },
    ],
  },
  {
    en: {
      title: 'Create a Virtual Environment',
      kicker: 'Module 0 · 3 of 5 · setup',
      lede: 'Do this once before Module 1. Never install Django “into Python globally” for class work.',
    },
    fa: {
      title: 'یک محیط مجازی بسازید',
      kicker: 'فصل ۰ · ۳ از ۵ · نصب',
      lede: 'این کار را یک‌بار پیش از فصل ۱ انجام دهید. جنگو را برای این دوره سراسری روی پایتون نصب نکنید.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'mkdir library && cd library', fa: 'mkdir library && cd library' },
          { en: 'python -m venv .venv', fa: 'python -m venv .venv' },
          { en: 'Windows: .venv\\Scripts\\activate  ·  macOS/Linux: source .venv/bin/activate', fa: 'ویندوز: .venv\\Scripts\\activate  ·  مک/لینوکس: source .venv/bin/activate' },
          { en: 'pip install django && django-admin --version', fa: 'pip install django && django-admin --version' },
        ],
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'bash',
        codeLabel: 'Terminal',
        code: `python -m venv .venv\n# Windows\n.venv\\Scripts\\activate\n# macOS / Linux\nsource .venv/bin/activate\n\npip install django\ndjango-admin --version`,
      },
    ],
  },
  {
    en: {
      title: 'When Setup Breaks',
      kicker: 'Module 0 · 4 of 5 · debug',
      lede: 'Most first-day Django errors are environment errors, not Django errors.',
    },
    fa: {
      title: 'وقتی نصب درست پیش نمی‌رود',
      kicker: 'فصل ۰ · ۴ از ۵ · عیب‌یابی',
      lede: 'بیشتر خطاهای روز اول از محیط سیستم است، نه از خود جنگو.',
    },
    sections: [
      {
        type: 'debug',
        debugEn: 'You run django-admin and Windows says it is not recognized.',
        debugFa: 'دستور django-admin را می‌زنید و ویندوز می‌گوید این فرمان را نمی‌شناسد.',
        codeLang: 'bash',
        codeLabel: 'Symptom',
        code: `C:\\library> django-admin --version\n'django-admin' is not recognized as an internal or external command`,
        bugEn: 'The venv is not active, or Django was installed outside it. Activate .venv, then pip show django. The path should sit inside .venv.',
        bugFa: 'محیط مجازی فعال نیست، یا جنگو بیرون آن نصب شده. اول .venv را فعال کنید، بعد pip show django بزنید. مسیر باید داخل .venv باشد.',
      },
      {
        type: 'checklist',
        items: [
          { en: 'I can write a Python function and a small class.', fa: 'می‌توانم یک تابع و یک کلاس کوچک پایتون بنویسم.' },
          { en: 'I know a list is ordered and a dict maps keys to values.', fa: 'می‌دانم list ترتیب دارد و dict کلید را به مقدار وصل می‌کند.' },
          { en: 'I know HTML is what the browser renders.', fa: 'می‌دانم مرورگر صفحه را با HTML می‌سازد.' },
          { en: 'I know a URL is an address for a request.', fa: 'می‌دانم URL همان آدرس درخواست است.' },
          { en: 'I know a database stores data in tables.', fa: 'می‌دانم پایگاه‌داده اطلاعات را در جدول نگه می‌دارد.' },
          { en: 'I have a working venv and can install packages.', fa: 'محیط مجازی‌ام کار می‌کند و بلدم بسته نصب کنم.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Module 0 Checkpoint',
      kicker: 'Module 0 · 5 of 5 · ready',
      lede: 'You do not need to memorize Django yet. You need a working Python environment and one question: what happens when the browser asks for a page?',
    },
    fa: {
      title: 'جمع‌بندی فصل ۰',
      kicker: 'فصل ۰ · ۵ از ۵ · آمادهٔ شروع',
      lede: 'لازم نیست هنوز دستورهای جنگو را حفظ کنید. یک محیط پایتون سالم کافی است، به‌علاوهٔ این سؤال: وقتی مرورگر صفحه می‌خواهد چه اتفاقی می‌افتد؟',
    },
    sections: [
      {
        type: 'checkpoint',
        moduleId: 0,
        recap: [
          { en: 'This course teaches Django by building a library app.', fa: 'در این دوره جنگو را با ساخت برنامهٔ کتابخانه یاد می‌گیرید.' },
          { en: 'Python, HTML, HTTP, SQL, and venv are assumed at a basic level.', fa: 'پایتون، HTML، HTTP، SQL و محیط مجازی در حد مقدماتی لازم است.' },
          { en: 'Next: what problem Django solves, then Hello World.', fa: 'بعد می‌بینیم جنگو چه مشکلی را حل می‌کند و اولین صفحه را می‌سازیم.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, '0', 'libAct0Name')
