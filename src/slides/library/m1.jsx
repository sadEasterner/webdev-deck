import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'I Want a Web Application', kicker: 'Module 1 · what is Django?', lede: 'The browser only speaks HTTP. A Python script on your laptop is not a website until something accepts requests and returns HTML.' },
    fa: { title: 'می‌خواهم یک وب‌اپ بسازم', kicker: 'پردهٔ ۱ · Django چیست؟', lede: 'مرورگر فقط HTTP می‌فهمد. یک اسکریپت Python وقتی وب‌سایت می‌شود که چیزی درخواست بگیرد و HTML برگرداند.' },
    why: {
      en: 'Without a framework you would write sockets, headers, routing, HTML escaping, cookies, and SQL by hand. Django is that boring, dangerous work — already solved.',
      fa: 'بدون فریم‌ورک باید سوکت، هدر، مسیر، escape کردن HTML، کوکی و SQL را دستی بنویسید. Django همان کار خسته‌کننده و خطرناک را از قبل حل کرده است.',
    },
    cards: [
      { label: 'Framework', en: 'Reusable structure for web apps', fa: 'ساختار آماده برای وب‌اپ' },
      { label: 'Django', en: 'Python framework with URLs, views, models, templates, admin', fa: 'فریم‌ورک Python با URL، view، model، template و admin' },
      { label: 'Your job', en: 'Describe the library’s rules in Python', fa: 'قوانین کتابخانه را با Python توصیف کنید' },
    ],
  },
  {
    kind: 'flow',
    en: { title: 'The Django Mental Model', kicker: 'Request → response', lede: 'Click each box. This path never changes. Every later feature hangs off one of these steps.' },
    fa: { title: 'مدل ذهنی Django', kicker: 'درخواست ← پاسخ', lede: 'روی هر جعبه کلیک کنید. این مسیر عوض نمی‌شود. هر ویژگی بعدی به یکی از همین قدم‌ها وصل است.' },
    concept: {
      en: 'Browser sends HTTP. Django matches a URL, runs a view, maybe talks to the database, fills a template, returns HTML.',
      fa: 'مرورگر HTTP می‌فرستد. Django URL را جور می‌کند، view را اجرا می‌کند، شاید با پایگاه‌داده حرف بزند، template را پر می‌کند و HTML برمی‌گرداند.',
    },
    steps: [
      { label: 'Browser', en: 'You type /hello/ or click a link.', fa: 'آدرس /hello/ را می‌زنید یا روی لینک کلیک می‌کنید.' },
      { label: 'HTTP request', en: 'GET /hello/ plus headers.', fa: 'GET /hello/ به‌همراه هدرها.' },
      { label: 'urls.py', en: 'Django asks: which pattern matches this path?', fa: 'Django می‌پرسد: کدام الگو با این مسیر جور است؟' },
      { label: 'View', en: 'A Python function receives the request.', fa: 'یک تابع Python درخواست را می‌گیرد.' },
      { label: 'Model', en: 'Later: read or write the database. Skip this for Hello World.', fa: 'بعداً: خواندن یا نوشتن پایگاه‌داده. برای Hello World لازم نیست.' },
      { label: 'Template', en: 'Later: turn data into HTML. Hello World can return text.', fa: 'بعداً: داده را به HTML تبدیل می‌کند. Hello World می‌تواند متن برگرداند.' },
      { label: 'Response', en: 'HTML (or text) goes back to the browser.', fa: 'HTML یا متن به مرورگر برمی‌گردد.' },
    ],
  },
  {
    kind: 'cards',
    en: { title: 'Project vs App', kicker: 'Architecture', lede: 'A project is the whole site. An app is one job inside it — like catalog or borrowing.' },
    fa: { title: 'پروژه در برابر اپ', kicker: 'معماری', lede: 'پروژه کل سایت است. اپ یک وظیفه داخل آن است — مثل فهرست یا امانت.' },
    why: {
      en: 'Beginners dump everything into one folder and get lost. Split by domain: catalog for books, later members and borrows.',
      fa: 'مبتدی‌ها همه چیز را در یک پوشه می‌ریزند و گم می‌شوند. بر اساس دامنه جدا کنید: catalog برای کتاب، بعد اعضا و امانت.',
    },
    cards: [
      { label: 'config/', en: 'settings.py, root urls.py — the project', fa: 'settings.py و urls.py ریشه — پروژه' },
      { label: 'catalog/', en: 'Your first app: books (and later more)', fa: 'اولین اپ: کتاب‌ها (و بعد بیشتر)' },
      { label: 'manage.py', en: 'The remote control for the project', fa: 'ریموت‌کنترل پروژه' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'Create the Project', kicker: '🧪 Try it', lede: 'Django generates the project skeleton. You did not write those files — Django did.' },
    fa: { title: 'پروژه را بسازید', kicker: '🧪 امتحان کنید', lede: 'Django اسکلت پروژه را می‌سازد. شما آن فایل‌ها را ننوشتید — Django نوشت.' },
    steps: [
      { en: 'django-admin startproject config .', fa: 'django-admin startproject config .' },
      { en: 'python manage.py startapp catalog', fa: 'python manage.py startapp catalog' },
      { en: 'Open config/settings.py and add "catalog" to INSTALLED_APPS.', fa: 'config/settings.py را باز کنید و "catalog" را به INSTALLED_APPS اضافه کنید.' },
      { en: 'python manage.py runserver  then visit http://127.0.0.1:8000/', fa: 'python manage.py runserver سپس http://127.0.0.1:8000/ را باز کنید.' },
    ],
    origin: 'django',
    codeLang: 'bash',
    codeLabel: 'Django-generated commands',
    code: `django-admin startproject config .\npython manage.py startapp catalog\npython manage.py runserver`,
  },
  {
    kind: 'code',
    en: { title: 'Hello World: URL → View → Text', kicker: 'The smallest possible page', lede: 'Ignore models and templates. Prove that a URL can reach a Python function.' },
    fa: { title: 'Hello World: URL ← View ← متن', kicker: 'کوچک‌ترین صفحهٔ ممکن', lede: 'model و template را نادیده بگیرید. ثابت کنید یک URL به یک تابع Python می‌رسد.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/views.py  +  config/urls.py',
    code: `# catalog/views.py  ← you write this\nfrom django.http import HttpResponse\n\ndef hello(request):\n    return HttpResponse("Hello World!")\n\n# config/urls.py  ← you add one line to Django's file\nfrom django.contrib import admin\nfrom django.urls import path\nfrom catalog import views\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("hello/", views.hello),\n]`,
    notes: [
      { line: 'request', en: 'Django builds this object from the HTTP request.', fa: 'Django این شیء را از درخواست HTTP می‌سازد.' },
      { line: 'HttpResponse', en: 'Wraps the body and status. The browser shows the text.', fa: 'بدنه و وضعیت را بسته می‌کند. مرورگر متن را نشان می‌دهد.' },
      { line: 'path("hello/")', en: 'Matches GET /hello/ and calls views.hello.', fa: 'با GET /hello/ جور می‌شود و views.hello را صدا می‌زند.' },
    ],
  },
  {
    kind: 'flow',
    en: { title: 'What Happens Internally', kicker: 'GET /hello/', lede: 'Say this out loud until it feels obvious. Later modules only add stops on the same road.' },
    fa: { title: 'داخل چه اتفاقی می‌افتد', kicker: 'GET /hello/', lede: 'این را بلند بگویید تا بدیهی شود. پرده‌های بعد فقط ایستگاه به همین جاده اضافه می‌کنند.' },
    steps: [
      { label: 'GET /hello/', en: 'The browser asks Django for that path.', fa: 'مرورگر آن مسیر را از Django می‌خواهد.' },
      { label: 'urls.py', en: 'path("hello/", views.hello) wins.', fa: 'path("hello/", views.hello) برنده است.' },
      { label: 'hello()', en: 'Your function runs. It must return a response.', fa: 'تابع شما اجرا می‌شود. باید یک پاسخ برگرداند.' },
      { label: '"Hello World!"', en: 'HttpResponse sends text with status 200.', fa: 'HttpResponse متن را با وضعیت ۲۰۰ می‌فرستد.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'Page Not Found', kicker: '🐛 Debug this', lede: 'You visit /hello and see Django’s 404 page.' },
    fa: { title: 'صفحه پیدا نشد', kicker: '🐛 این را دیباگ کنید', lede: 'آدرس /hello را باز می‌کنید و صفحهٔ ۴۰۴ جنگو را می‌بینید.' },
    debugEn: 'The trailing slash matters. Django’s default APPEND_SLASH looks for /hello/ — not /hello in some setups. Also check the path string.',
    debugFa: 'اسلش پایانی مهم است. به‌طور پیش‌فرض APPEND_SLASH مسیر /hello/ را می‌خواهد. همچنین رشتهٔ path را چک کنید.',
    codeLang: 'python',
    codeLabel: 'Broken urls.py',
    code: `urlpatterns = [\n    path("hello", views.hello),  # missing trailing slash\n]`,
    bugEn: 'Use path("hello/", views.hello) and visit http://127.0.0.1:8000/hello/ — notice both the function name and the URL.',
    bugFa: 'از path("hello/", views.hello) استفاده کنید و http://127.0.0.1:8000/hello/ را باز کنید — هم نام تابع و هم URL را ببینید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: /about/', kicker: '🎯 Your turn', lede: 'Do not look at the solution until /about/ shows a sentence about your library.' },
    fa: { title: 'چالش: /about/', kicker: '🎯 نوبت شما', lede: 'تا وقتی /about/ یک جمله دربارهٔ کتابخانه نشان نداده، راه‌حل را باز نکنید.' },
    challenge: {
      promptEn: 'Add GET /about/ that returns a short About page as plain text (HttpResponse is enough).',
      promptFa: 'مسیر GET /about/ را اضافه کنید که صفحهٔ کوتاه About را به‌صورت متن برگرداند (HttpResponse کافی است).',
      hintEn: 'Copy the hello pattern: a new view function + a new path() line.',
      hintFa: 'الگوی hello را کپی کنید: یک تابع view تازه + یک خط path() تازه.',
      lang: 'python',
      solution: `def about(request):\n    return HttpResponse("Central Library — borrow books, return books.")\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("hello/", views.hello),\n    path("about/", views.about),\n]`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 1,
    en: { title: 'Module 1 Checkpoint', kicker: '✅ Request reached a view', lede: 'If you can trace Browser → URL → view → response on paper, you are ready for real pages.' },
    fa: { title: 'ایست بازرسی پردهٔ ۱', kicker: '✅ درخواست به view رسید', lede: 'اگر مسیر مرورگر ← URL ← view ← پاسخ را روی کاغذ بکشید، برای صفحات واقعی آماده‌اید.' },
    recap: [
      { en: 'Django is a web framework: it receives HTTP and returns a response.', fa: 'Django یک فریم‌ورک وب است: HTTP می‌گیرد و پاسخ می‌دهد.' },
      { en: 'A project holds settings; an app holds a feature area.', fa: 'پروژه تنظیمات را نگه می‌دارد؛ اپ یک حوزهٔ کاری است.' },
      { en: 'path() chooses the view. The view must return HttpResponse.', fa: 'path() view را انتخاب می‌کند. view باید HttpResponse برگرداند.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'I', 'libAct1Name')
