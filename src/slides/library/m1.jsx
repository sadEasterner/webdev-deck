import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'I Want a Web Application',
      kicker: 'Module 1 · 1 of 5 · what is Django?',
      lede: 'The browser only speaks HTTP. A Python script becomes a website when something accepts requests and returns HTML. Click Step to watch a request move.',
    },
    fa: {
      title: 'می‌خواهم یک برنامهٔ وب بسازم',
      kicker: 'فصل ۱ · ۱ از ۵ · جنگو چیست؟',
      lede: 'مرورگر فقط HTTP بلد است. اسکریپت پایتون وقتی وب‌سایت می‌شود که چیزی درخواست را بگیرد و HTML برگرداند. روی «قدم بعدی» بزنید و مسیر را ببینید.',
    },
    sections: [
      {
        type: 'why',
        en: 'Without a framework you write sockets, headers, routing, HTML escaping, cookies, and SQL by hand. Django is that boring, dangerous work — already solved.',
        fa: 'بدون فریم‌ورک باید سوکت، هدر، مسیرها، امن‌سازی HTML، کوکی و SQL را خودتان بنویسید. جنگو همان کار خسته‌کننده و خطرناک را از پیش حل کرده است.',
      },
      {
        type: 'requestFlow',
        active: ['browser', 'urls', 'view', 'template', 'response'],
        animate: true,
        method: 'GET /hello/',
      },
      {
        type: 'concept',
        en: 'Browser → HTTP → urls.py → view → (model/db later) → template → HTML response. This path never changes.',
        fa: 'مرورگر ← HTTP ← urls.py ← ویو ← (بعداً مدل/پایگاه‌داده) ← قالب ← پاسخ HTML. این مسیر عوض نمی‌شود.',
      },
    ],
  },
  {
    en: {
      title: 'Project vs App',
      kicker: 'Module 1 · 2 of 5 · architecture',
      lede: 'A project is the whole site. An app is one job inside it — like catalog or borrowing.',
    },
    fa: {
      title: 'پروژه و اپ',
      kicker: 'فصل ۱ · ۲ از ۵ · معماری',
      lede: 'پروژه کل سایت است. اپ یک بخش کاری داخل آن است؛ مثلاً فهرست کتاب یا امانت.',
    },
    sections: [
      {
        type: 'why',
        en: 'Beginners dump everything into one folder and get lost. Split by domain: catalog for books, later members and borrows.',
        fa: 'مبتدی‌ها همه‌چیز را در یک پوشه می‌ریزند و گم می‌شوند. کار را جدا کنید: catalog برای کتاب، بعد اعضا و امانت.',
      },
      {
        type: 'cards',
        cards: [
          { label: 'config/', en: 'settings.py, root urls.py — the project', fa: 'settings.py و urls.py ریشه؛ مال کل پروژه' },
          { label: 'catalog/', en: 'Your first app: books (and later more)', fa: 'اولین اپ: کتاب‌ها (بعداً بخش‌های دیگر)' },
          { label: 'manage.py', en: 'The remote control for the project', fa: 'ابزار فرمان پروژه' },
        ],
      },
      {
        type: 'try',
        steps: [
          { en: 'django-admin startproject config .', fa: 'django-admin startproject config .' },
          { en: 'python manage.py startapp catalog', fa: 'python manage.py startapp catalog' },
          { en: 'Add "catalog" to INSTALLED_APPS in config/settings.py', fa: '"catalog" را به INSTALLED_APPS در config/settings.py اضافه کنید' },
          { en: 'python manage.py runserver → http://127.0.0.1:8000/', fa: 'python manage.py runserver → http://127.0.0.1:8000/' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Hello World: URL → View → Text',
      kicker: 'Module 1 · 3 of 5 · first page',
      lede: 'Ignore models and templates. Prove that a URL can reach a Python function.',
    },
    fa: {
      title: 'سلام دنیا: آدرس ← ویو ← متن',
      kicker: 'فصل ۱ · ۳ از ۵ · اولین صفحه',
      lede: 'فعلاً مدل و قالب را کنار بگذارید. فقط ثابت کنید یک آدرس به یک تابع پایتون می‌رسد.',
    },
    sections: [
      {
        type: 'requestFlow',
        active: ['urls', 'view', 'response'],
        animate: false,
        method: 'GET /hello/',
        compact: true,
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/views.py  +  config/urls.py',
        code: `# catalog/views.py\nfrom django.http import HttpResponse\n\ndef hello(request):\n    return HttpResponse("Hello World!")\n\n# config/urls.py — add one line\nfrom catalog import views\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("hello/", views.hello),\n]`,
        notes: [
          { line: 'request', en: 'Django builds this from the HTTP request.', fa: 'جنگو این شیء را از درخواست HTTP می‌سازد.' },
          { line: 'HttpResponse', en: 'Wraps body and status. Browser shows the text.', fa: 'بدنه و وضعیت را می‌پیچد. مرورگر متن را نشان می‌دهد.' },
          { line: 'path("hello/")', en: 'Matches GET /hello/ and calls views.hello.', fa: 'با GET /hello/ جور می‌شود و views.hello را صدا می‌زند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Run It — Then Break It',
      kicker: 'Module 1 · 4 of 5 · debug',
      lede: 'Visit /hello/. Then visit /hello without the slash and see what Django does.',
    },
    fa: {
      title: 'اجرا کنید — بعد خراب کنید',
      kicker: 'فصل ۱ · ۴ از ۵ · عیب‌یابی',
      lede: 'آدرس /hello/ را باز کنید. بعد /hello بدون اسلش را امتحان کنید و ببینید جنگو چه می‌کند.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Open http://127.0.0.1:8000/hello/ — you should see Hello World!', fa: 'http://127.0.0.1:8000/hello/ را باز کنید — باید Hello World! را ببینید' },
          { en: 'Say out loud: Browser → urls.py → hello() → HttpResponse', fa: 'بلند بگویید: مرورگر ← urls.py ← hello() ← HttpResponse' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You visit /hello and see Django’s 404 page.',
        debugFa: 'آدرس /hello را باز می‌کنید و صفحهٔ ۴۰۴ جنگو را می‌بینید.',
        codeLang: 'python',
        codeLabel: 'Broken urls.py',
        code: `urlpatterns = [\n    path("hello", views.hello),  # missing trailing slash\n]`,
        bugEn: 'Use path("hello/", views.hello) and visit /hello/ — notice both the function name and the URL.',
        bugFa: 'از path("hello/", views.hello) استفاده کنید و /hello/ را باز کنید — هم نام تابع و هم URL را ببینید.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: /about/',
      kicker: 'Module 1 · 5 of 5 · practice',
      lede: 'Do not look at the solution until /about/ shows a sentence about your library.',
    },
    fa: {
      title: 'تمرین: /about/',
      kicker: 'فصل ۱ · ۵ از ۵ · تمرین',
      lede: 'تا وقتی /about/ یک جمله دربارهٔ کتابخانه نشان نداده، راه‌حل را نگاه نکنید.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Add GET /about/ that returns a short About page as plain text (HttpResponse is enough).',
          promptFa: 'مسیر GET /about/ را اضافه کنید تا یک صفحهٔ کوتاه «دربارهٔ کتابخانه» به‌صورت متن ساده برگردد؛ HttpResponse کافی است.',
          hintEn: 'Copy the hello pattern: a new view function + a new path() line.',
          hintFa: 'همان الگوی hello را تکرار کنید: یک تابع ویو جدید و یک خط path() جدید.',
          lang: 'python',
          solution: `def about(request):\n    return HttpResponse("Central Library — borrow books, return books.")\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("hello/", views.hello),\n    path("about/", views.about),\n]`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 1,
        recap: [
          { en: 'Django receives HTTP and returns a response.', fa: 'جنگو درخواست HTTP می‌گیرد و پاسخ می‌دهد.' },
          { en: 'A project holds settings; an app holds a feature area.', fa: 'پروژه تنظیمات کل سایت را نگه می‌دارد؛ اپ یک بخش کاری است.' },
          { en: 'path() chooses the view. The view must return HttpResponse.', fa: 'path() ویو را انتخاب می‌کند. ویو باید HttpResponse برگرداند.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'I', 'libAct1Name')
