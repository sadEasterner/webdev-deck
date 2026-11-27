import { LibraryLesson } from './library/ui'

/**
 * Session 3 Django lessons.
 * Same section types as the library course (why, request path, code, try, debug, challenge).
 * The example is an encyclopedia entry, which is the shape of the Wiki project — not a library app.
 */

const N = 14

function kicker(n, topicEn, topicFa) {
  const num = String(n).padStart(2, '0')
  const faNum = num.replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
  const total = String(N).padStart(2, '0').replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
  return {
    en: `Session 3 · ${num} of ${String(N).padStart(2, '0')} · ${topicEn}`,
    fa: `جلسهٔ ۳ · ${faNum} از ${total} · ${topicFa}`,
  }
}

const LESSONS = [
  {
    en: {
      title: 'Set Up a Django Project',
      kicker: kicker(1, 'setup', 'راه‌اندازی').en,
      lede: 'Do this once, in order, before any Django slide. Each step has a result you can see. If a result is missing, stop and fix it before you go on.',
    },
    fa: {
      title: 'یک پروژهٔ جنگو راه بیندازید',
      kicker: kicker(1, 'setup', 'راه‌اندازی').fa,
      lede: 'این کار را یک بار و به ترتیب، پیش از هر اسلاید جنگو انجام دهید. هر مرحله نتیجه‌ای دارد که می‌بینید. اگر نتیجه نیامد، همان‌جا بایستید و درستش کنید.',
    },
    sections: [
      {
        type: 'why',
        en: 'Django is a Python package. A virtual environment keeps its version inside this project, so another course or project cannot break it. Most “nothing works” problems are a missing or inactive environment.',
        fa: 'جنگو یک بستهٔ پایتون است. محیط مجازی نسخهٔ آن را داخل همین پروژه نگه می‌دارد تا پروژهٔ دیگر آن را خراب نکند. بیشتر مشکل‌های «هیچ‌چیز کار نمی‌کند» از نبودن یا فعال نبودن محیط مجازی است.',
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'bash',
        codeLabel: 'Terminal',
        code: `mkdir wiki\ncd wiki\npython -m venv venv          # macOS / Linux: python3\nvenv\\Scripts\\Activate.ps1      # Windows PowerShell\nsource venv/bin/activate       # macOS / Linux\npip install django\ndjango-admin startproject config .`,
        notes: [
          { line: 'Activate', en: 'Run only the line for your system. Your prompt then starts with (venv). If it does not, nothing after this installs in the right place.', fa: 'فقط خط مخصوص سیستم خودتان را اجرا کنید. بعد از آن ابتدای خط فرمان (venv) می‌آید. اگر نیامد، بقیه جای درست نصب نمی‌شود.' },
          { line: 'startproject config .', en: 'The dot matters: manage.py lands in this folder, not in a second config/ folder.', fa: 'نقطه مهم است: manage.py در همین پوشه می‌آید، نه در پوشهٔ config/ دوم.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You run django-admin or manage.py and the terminal says the command is not recognized, or ModuleNotFoundError: No module named django.',
        debugFa: 'django-admin یا manage.py را اجرا می‌کنید و ترمینال می‌گوید دستور شناخته نمی‌شود یا ModuleNotFoundError: No module named django.',
        codeLang: 'bash',
        codeLabel: 'What the terminal looks like',
        code: `PS D:\\wiki> pip install django\nPS D:\\wiki> python manage.py runserver\nModuleNotFoundError: No module named 'django'\n# the prompt has no (venv) in front`,
        bugEn: 'The environment was not active when you installed, or you opened a new terminal. Activate venv again, then pip install django. On Windows, if Activate.ps1 is blocked, run: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned.',
        bugFa: 'هنگام نصب محیط مجازی فعال نبوده یا ترمینال تازه باز کرده‌اید. دوباره venv را فعال کنید و pip install django بزنید. در ویندوز اگر Activate.ps1 بسته بود: Set-ExecutionPolicy -Scope CurrentUser RemoteSigned.',
      },
    ],
  },
  {
    en: {
      title: 'Add the App and Run It',
      kicker: kicker(2, 'setup', 'راه‌اندازی').en,
      lede: 'The project exists. Now create the app that holds your pages, register it, and prove the server answers. Run these with (venv) still active.',
    },
    fa: {
      title: 'اپ را اضافه کنید و اجرا کنید',
      kicker: kicker(2, 'setup', 'راه‌اندازی').fa,
      lede: 'پروژه ساخته شد. حالا اپی را بسازید که صفحه‌هایتان در آن است، ثبتش کنید و ثابت کنید سرور جواب می‌دهد. این دستورها را با (venv) فعال اجرا کنید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'bash',
        codeLabel: 'Terminal',
        code: `python manage.py startapp encyclopedia\npip freeze > requirements.txt\npython manage.py migrate\npython manage.py runserver`,
        notes: [
          { line: 'startapp', en: 'Creates encyclopedia/ with models.py, views.py, admin.py. It is not active until the next step.', fa: 'پوشهٔ encyclopedia/ را با models.py و views.py و admin.py می‌سازد. تا گام بعد فعال نیست.' },
          { line: 'requirements.txt', en: 'A grader installs from this file. Re-run it after every pip install.', fa: 'مصحح از همین فایل نصب می‌کند. بعد از هر pip install دوباره بسازیدش.' },
          { line: 'migrate', en: 'Django creates its own tables once. Do it before the first runserver.', fa: 'جنگو یک‌بار جدول‌های خودش را می‌سازد. پیش از اولین runserver انجامش دهید.' },
        ],
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'config/settings.py',
        code: `INSTALLED_APPS = [\n    "django.contrib.admin",\n    # ... the other django.contrib lines stay\n    "encyclopedia",  # add this line\n]`,
        notes: [
          { line: '"encyclopedia"', en: 'Without it Django ignores the app’s models and templates. It is the line people forget.', fa: 'بدون آن جنگو مدل‌ها و قالب‌های اپ را نمی‌بیند. همان خطی است که فراموش می‌شود.' },
        ],
      },
      {
        type: 'try',
        steps: [
          { en: 'Open http://127.0.0.1:8000/ — you should see the rocket page, “The install worked successfully!”', fa: 'http://127.0.0.1:8000/ را باز کنید — باید صفحهٔ موشک و «The install worked successfully!» را ببینید.' },
          { en: 'git init, then create .gitignore containing venv/ and db.sqlite3.', fa: 'git init و بعد .gitignore با venv/ و db.sqlite3 بسازید.' },
          { en: 'git add . and make your first commit. Your teammates start from this commit.', fa: 'git add . و اولین commit را بزنید. هم‌تیمی‌ها از همین commit شروع می‌کنند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'The Browser Only Speaks HTTP',
      kicker: kicker(3, 'what Django is', 'جنگو چیست').en,
      lede: 'A Python function is not a website until something accepts a request and returns a response. Click Step and watch that path. It does not change for the rest of the course.',
    },
    fa: {
      title: 'مرورگر فقط HTTP بلد است',
      kicker: kicker(3, 'what Django is', 'جنگو چیست').fa,
      lede: 'تابع پایتون تا وقتی کسی درخواست را نگیرد و پاسخ ندهد، وب‌سایت نیست. روی «قدم بعدی» بزنید. این مسیر تا آخر دوره همان است.',
    },
    sections: [
      {
        type: 'why',
        en: 'Without a framework you write routing, headers, HTML escaping, and SQL by hand. Django is that work, already done. You write the view, the template, and the model.',
        fa: 'بدون فریم‌ورک باید مسیر، هدر، امن‌سازی HTML و SQL را خودتان بنویسید. جنگو همان کار را از پیش کرده. شما ویو، قالب و مدل را می‌نویسید.',
      },
      {
        type: 'requestFlow',
        active: ['browser', 'urls', 'view', 'template', 'response'],
        animate: true,
        method: 'GET /wiki/Python/',
      },
      {
        type: 'concept',
        en: 'Browser → urls.py → view → template → HTML response. Models join this path when the page reads the database. Wiki’s graded pages follow this exact path.',
        fa: 'مرورگر ← urls.py ← ویو ← قالب ← پاسخ HTML. وقتی صفحه از پایگاه‌داده می‌خواند، مدل هم به همین مسیر می‌پیوندد. صفحه‌های نمره‌دار Wiki همین مسیر را دارند.',
      },
    ],
  },
  {
    en: {
      title: 'A Project Holds Apps',
      kicker: kicker(4, 'layout', 'ساختار').en,
      lede: 'The project is the whole site: settings and the root URL list. An app is one job inside it. For this session the job is encyclopedia entries.',
    },
    fa: {
      title: 'پروژه اپ‌ها را نگه می‌دارد',
      kicker: kicker(4, 'layout', 'ساختار').fa,
      lede: 'پروژه کل سایت است: تنظیمات و فهرست آدرس ریشه. اپ یک کار داخل آن است. کار این جلسه مدخل‌های دانشنامه است.',
    },
    sections: [
      {
        type: 'cards',
        cards: [
          { label: 'config/', en: 'settings.py and the root urls.py', fa: 'settings.py و urls.py ریشه' },
          { label: 'encyclopedia/', en: 'Views, models, and templates for entries', fa: 'ویو، مدل و قالب مدخل‌ها' },
          { label: 'manage.py', en: 'runserver, migrate, and the admin', fa: 'runserver، migrate و پنل مدیریت' },
        ],
      },
      {
        type: 'try',
        steps: [
          { en: 'Open config/settings.py and find INSTALLED_APPS. “encyclopedia” is in that list.', fa: 'config/settings.py را باز کنید و INSTALLED_APPS را پیدا کنید. «encyclopedia» در آن فهرست است.' },
          { en: 'Open the encyclopedia/ folder. Find models.py, views.py, and admin.py, and name the job of each.', fa: 'پوشهٔ encyclopedia/ را باز کنید. models.py و views.py و admin.py را پیدا کنید و کار هرکدام را بگویید.' },
          { en: 'There is no urls.py inside the app. You create it yourself later.', fa: 'داخل اپ urls.py نیست. بعداً خودتان می‌سازید.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'A URL Calls a Function',
      kicker: kicker(5, 'first view', 'اولین ویو').en,
      lede: 'Ignore the database for one page. Prove that /hello/ reaches a Python function and the browser shows what that function returns.',
    },
    fa: {
      title: 'یک آدرس یک تابع را صدا می‌زند',
      kicker: kicker(5, 'first view', 'اولین ویو').fa,
      lede: 'برای یک صفحه پایگاه‌داده را کنار بگذارید. ثابت کنید /hello/ به یک تابع پایتون می‌رسد و مرورگر همان را نشان می‌دهد که تابع برمی‌گرداند.',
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
        codeLabel: 'encyclopedia/views.py  +  config/urls.py',
        code: `# encyclopedia/views.py\nfrom django.http import HttpResponse\n\ndef hello(request):\n    return HttpResponse("Hello from Django")\n\n# config/urls.py\nfrom django.urls import path\nfrom encyclopedia import views\n\nurlpatterns = [\n    path("hello/", views.hello),\n]`,
        notes: [
          { line: 'request', en: 'Django builds this object from the HTTP request. Every view receives it.', fa: 'جنگو این شیء را از درخواست HTTP می‌سازد. هر ویو آن را می‌گیرد.' },
          { line: 'HttpResponse', en: 'The body the browser will show. A real page later uses render() instead.', fa: 'بدنه‌ای که مرورگر نشان می‌دهد. صفحهٔ واقعی بعداً از render() استفاده می‌کند.' },
          { line: 'path("hello/")', en: 'If the path matches, Django calls views.hello.', fa: 'اگر مسیر جور شود، جنگو views.hello را صدا می‌زند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Run It, Then Break the Slash',
      kicker: kicker(6, 'debug', 'عیب‌یابی').en,
      lede: 'Open /hello/. Then open /hello without the trailing slash and read the 404. The path string and the view name are two different things.',
    },
    fa: {
      title: 'اجرا کنید، بعد اسلش را بشکنید',
      kicker: kicker(6, 'debug', 'عیب‌یابی').fa,
      lede: '/hello/ را باز کنید. بعد /hello را بدون اسلش باز کنید و ۴۰۴ را بخوانید. رشتهٔ مسیر و نام ویو دو چیز جدا هستند.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'http://127.0.0.1:8000/hello/ shows Hello from Django.', fa: 'http://127.0.0.1:8000/hello/ باید Hello from Django را نشان دهد.' },
          { en: 'Say the path out loud: browser → urls.py → hello() → HttpResponse.', fa: 'مسیر را بلند بگویید: مرورگر ← urls.py ← hello() ← HttpResponse.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You visit /hello and Django’s debug page says the path does not match.',
        debugFa: '/hello را باز می‌کنید و صفحهٔ اشکال‌زدایی جنگو می‌گوید مسیر جور نشده.',
        codeLang: 'python',
        codeLabel: 'Broken urls.py',
        code: `urlpatterns = [\n    path("hello", views.hello),  # no trailing slash\n]`,
        bugEn: 'The pattern and the URL you type must agree. Use path("hello/", views.hello) and visit /hello/.',
        bugFa: 'الگو و آدرسی که تایپ می‌کنید باید یکی باشند. path("hello/", views.hello) و آدرس /hello/.',
      },
    ],
  },
  {
    en: {
      title: 'Templates Fill HTML',
      kicker: kicker(7, 'templates', 'قالب').en,
      lede: 'HttpResponse is a proof. A page is an HTML file plus a context dictionary. The view chooses both.',
    },
    fa: {
      title: 'قالب، HTML را پر می‌کند',
      kicker: kicker(7, 'templates', 'قالب').fa,
      lede: 'HttpResponse فقط اثبات بود. صفحه یک فایل HTML است به‌علاوهٔ یک دیکشنری context. ویو هر دو را انتخاب می‌کند.',
    },
    sections: [
      {
        type: 'requestFlow',
        active: ['view', 'template', 'response'],
        animate: false,
        method: 'GET /wiki/Python/',
        compact: true,
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'views.py',
        code: `from django.shortcuts import render\n\ndef entry(request, title):\n    return render(request, "encyclopedia/entry.html", {\n        "title": title,\n        "body": "Python is a programming language.",\n    })`,
        notes: [
          { line: 'render', en: 'Loads the template, fills {{ variables }}, returns an HTML response.', fa: 'قالب را می‌خواند، {{ متغیرها }} را پر می‌کند و پاسخ HTML برمی‌گرداند.' },
          { line: 'title', en: 'The URL captured this. path("wiki/<str:title>/", views.entry).', fa: 'آدرس این را گرفته. path("wiki/<str:title>/", views.entry).' },
        ],
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'html',
        codeLabel: 'templates/encyclopedia/entry.html',
        code: `<h1>{{ title }}</h1>\n<div>{{ body }}</div>`,
        notes: [
          { line: '{{ title }}', en: 'Django escapes this. A user cannot inject a <script> through the variable.', fa: 'جنگو این را escape می‌کند. کاربر از این متغیر <script> تزریق نمی‌کند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'A Model Is a Table',
      kicker: kicker(8, 'models', 'مدل').en,
      lede: 'An entry has a title and a body. That sentence is a database table. You describe it in Python; Django writes the SQL.',
    },
    fa: {
      title: 'مدل یک جدول است',
      kicker: kicker(8, 'models', 'مدل').fa,
      lede: 'یک مدخل عنوان و متن دارد. همان جمله یک جدول پایگاه‌داده است. شما آن را در پایتون می‌نویسید؛ جنگو SQL را می‌سازد.',
    },
    sections: [
      {
        type: 'why',
        en: 'Wiki’s starter code stores Markdown files, so the graded project may not use this model. Commerce will. Learn the table now, on a shape you already understand: title and body.',
        fa: 'کد آمادهٔ Wiki مارک‌داون را در فایل نگه می‌دارد، پس پروژهٔ نمره‌دار شاید از این مدل استفاده نکند. Commerce استفاده می‌کند. جدول را الان یاد بگیرید، با شکلی که می‌شناسید: عنوان و متن.',
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'encyclopedia/models.py',
        code: `from django.db import models\n\nclass Entry(models.Model):\n    title = models.CharField(max_length=64, unique=True)\n    body = models.TextField()\n\n    def __str__(self):\n        return self.title`,
        notes: [
          { line: 'CharField', en: 'A short required string. unique=True means two entries cannot share a title.', fa: 'رشتهٔ کوتاه و اجباری. unique=True یعنی دو مدخل عنوان یکسان ندارند.' },
          { line: 'TextField', en: 'A long string. This is the page body.', fa: 'رشتهٔ بلند. این متن صفحه است.' },
          { line: '__str__', en: 'What the admin and the shell show instead of Entry object (1).', fa: 'آنچه admin و shell به‌جای Entry object (1) نشان می‌دهند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Migrations Create the Table',
      kicker: kicker(9, 'migrate', 'migrate').en,
      lede: 'Saving models.py does not change the database. Two commands do: make the migration file, then apply it.',
    },
    fa: {
      title: 'migration جدول را می‌سازد',
      kicker: kicker(9, 'migrate', 'migrate').fa,
      lede: 'ذخیرهٔ models.py پایگاه‌داده را عوض نمی‌کند. دو دستور این کار را می‌کنند: فایل migration را بسازید، بعد اعمالش کنید.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'python manage.py makemigrations encyclopedia', fa: 'python manage.py makemigrations encyclopedia' },
          { en: 'Open the new file under encyclopedia/migrations/ and find CreateModel.', fa: 'فایل تازه را در encyclopedia/migrations/ باز کنید و CreateModel را پیدا کنید.' },
          { en: 'python manage.py migrate', fa: 'python manage.py migrate' },
          { en: 'python manage.py shell, then Entry.objects.all() — an empty list.', fa: 'python manage.py shell و بعد Entry.objects.all() — یک لیست خالی.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'The page crashes: no such table: encyclopedia_entry.',
        debugFa: 'صفحه می‌ترکد: no such table: encyclopedia_entry.',
        codeLang: 'bash',
        codeLabel: 'What you skipped',
        code: `# models.py was saved\n# makemigrations was never run\npython manage.py runserver`,
        bugEn: 'The model class is not the table. Run makemigrations, then migrate, and restart nothing else.',
        bugFa: 'کلاس مدل همان جدول نیست. makemigrations و بعد migrate را اجرا کنید.',
      },
    ],
  },
  {
    en: {
      title: 'Add a Row in the Admin',
      kicker: kicker(10, 'admin', 'admin').en,
      lede: 'Register the model, create a superuser, and add one entry by hand. If the admin can save it, the table works.',
    },
    fa: {
      title: 'یک سطر در admin اضافه کنید',
      kicker: kicker(10, 'admin', 'admin').fa,
      lede: 'مدل را ثبت کنید، یک superuser بسازید و یک مدخل را دستی اضافه کنید. اگر admin ذخیره کند، جدول کار می‌کند.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'encyclopedia/admin.py',
        code: `from django.contrib import admin\nfrom .models import Entry\n\nadmin.site.register(Entry)`,
        notes: [
          { line: 'register', en: 'Without this line, /admin/ has no Entry section.', fa: 'بدون این خط، /admin/ بخش Entry ندارد.' },
        ],
      },
      {
        type: 'try',
        steps: [
          { en: 'python manage.py createsuperuser', fa: 'python manage.py createsuperuser' },
          { en: 'Open /admin/, log in, and add an entry titled Python.', fa: '/admin/ را باز کنید، وارد شوید و مدخلی با عنوان Python بسازید.' },
          { en: 'In the shell, Entry.objects.get(title="Python").body', fa: 'در shell: Entry.objects.get(title="Python").body' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'List Entries, Then Open One',
      kicker: kicker(11, 'read', 'خواندن').en,
      lede: 'Two views. The index asks the model for every row. The entry view asks for one title and renders it. This is the Wiki index and the Wiki page.',
    },
    fa: {
      title: 'فهرست مدخل‌ها، بعد باز کردن یکی',
      kicker: kicker(11, 'read', 'خواندن').fa,
      lede: 'دو ویو. فهرست همهٔ سطرها را از مدل می‌گیرد. ویوی مدخل یک عنوان را می‌گیرد و رندر می‌کند. این همان فهرست Wiki و صفحهٔ Wiki است.',
    },
    sections: [
      {
        type: 'requestFlow',
        active: ['urls', 'view', 'model', 'db', 'template', 'response'],
        animate: true,
        method: 'GET /wiki/Python/',
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'views.py',
        code: `from django.shortcuts import render, get_object_or_404\nfrom .models import Entry\n\ndef index(request):\n    entries = Entry.objects.order_by("title")\n    return render(request, "encyclopedia/index.html", {"entries": entries})\n\ndef entry(request, title):\n    page = get_object_or_404(Entry, title=title)\n    return render(request, "encyclopedia/entry.html", {"entry": page})`,
        notes: [
          { line: 'order_by', en: 'The index is a queryset, not a list you built by hand.', fa: 'فهرست یک queryset است، نه لیستی که دستی ساخته‌اید.' },
          { line: 'get_object_or_404', en: 'Missing title → your 404, not a server crash.', fa: 'عنوان نبود → ۴۰۴ خودتان، نه سقوط سرور.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'POST Creates an Entry',
      kicker: kicker(12, 'create', 'ساخت').en,
      lede: 'GET shows an empty form. POST reads request.POST, saves a row, and redirects to the new page. The redirect stops a refresh from saving twice.',
    },
    fa: {
      title: 'POST یک مدخل می‌سازد',
      kicker: kicker(12, 'create', 'ساخت').fa,
      lede: 'GET فرم خالی را نشان می‌دهد. POST مقدار request.POST را می‌خواند، سطر را ذخیره می‌کند و به صفحهٔ تازه redirect می‌کند. redirect جلوی ذخیرهٔ دوباره با رفرش را می‌گیرد.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'views.py',
        code: `from django.shortcuts import redirect\n\ndef new_entry(request):\n    if request.method == "POST":\n        title = request.POST["title"].strip()\n        body = request.POST["body"]\n        if Entry.objects.filter(title=title).exists():\n            return render(request, "encyclopedia/new.html", {\n                "error": "That title already exists.",\n            })\n        Entry.objects.create(title=title, body=body)\n        return redirect("entry", title=title)\n    return render(request, "encyclopedia/new.html")`,
        notes: [
          { line: 'exists()', en: 'Wiki’s rule: creating a title that already exists must not overwrite it.', fa: 'قانون Wiki: ساخت عنوانی که هست نباید روی قبلی بنویسد.' },
          { line: 'redirect', en: 'The browser then GETs the entry page. It does not resubmit the form.', fa: 'مرورگر بعد صفحهٔ مدخل را GET می‌کند. فرم را دوباره نمی‌فرستد.' },
        ],
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'html',
        codeLabel: 'templates/encyclopedia/new.html',
        code: `<form method="post">\n  {% csrf_token %}\n  <input name="title" required>\n  <textarea name="body" required></textarea>\n  <button type="submit">Save</button>\n</form>\n{% if error %}<p>{{ error }}</p>{% endif %}`,
        notes: [
          { line: 'csrf_token', en: 'Django rejects the POST without this hidden field. 403 means you forgot it.', fa: 'جنگو بدون این فیلد مخفی POST را رد می‌کند. ۴۰۳ یعنی جا انداخته‌اید.' },
          { line: 'name=', en: 'request.POST["title"] only exists if the input is named title.', fa: 'request.POST["title"] فقط وقتی هست که name ورودی title باشد.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'The Same Form Edits',
      kicker: kicker(13, 'edit', 'ویرایش').en,
      lede: 'Load the row, put its body in the textarea, and on POST save back onto that same row. Do not create a second entry.',
    },
    fa: {
      title: 'همان فرم ویرایش می‌کند',
      kicker: kicker(13, 'edit', 'ویرایش').fa,
      lede: 'سطر را بارگذاری کنید، متنش را در textarea بگذارید و در POST روی همان سطر ذخیره کنید. مدخل دوم نسازید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'views.py',
        code: `def edit(request, title):\n    page = get_object_or_404(Entry, title=title)\n    if request.method == "POST":\n        page.body = request.POST["body"]\n        page.save()\n        return redirect("entry", title=page.title)\n    return render(request, "encyclopedia/edit.html", {"entry": page})`,
        notes: [
          { line: 'page.save()', en: 'Updates the row you loaded. create() would insert another row.', fa: 'همان سطری را که بارگذاری کردید به‌روز می‌کند. create() سطر دیگری اضافه می‌کند.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You submit the edit form and the body on the entry page is unchanged.',
        debugFa: 'فرم ویرایش را می‌فرستید و متن صفحهٔ مدخل عوض نشده.',
        codeLang: 'html',
        codeLabel: 'edit.html',
        code: `<textarea>{{ entry.body }}</textarea>\n{# the textarea has no name #}`,
        bugEn: 'request.POST only contains named fields. Add name="body" to the textarea.',
        bugFa: 'request.POST فقط فیلدهای nameدار را دارد. به textarea مقدار name="body" بدهید.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Search by Title',
      kicker: kicker(14, 'before Wiki', 'پیش از Wiki').en,
      lede: 'Do not open the solution until a query string finds entries. Then you are ready for the Wiki submit steps on the next slides. Those steps use the course’s Markdown files; the path you just learned is the same.',
    },
    fa: {
      title: 'تمرین: جستجو با عنوان',
      kicker: kicker(14, 'before Wiki', 'پیش از Wiki').fa,
      lede: 'تا وقتی یک query string مدخل پیدا نکرده، راه‌حل را باز نکنید. بعد برای گام‌های ارسال Wiki در اسلایدهای بعدی آماده‌اید. آن گام‌ها از فایل مارک‌داون دوره استفاده می‌کنند؛ مسیری که یاد گرفتید همان است.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'GET /search/?q=py should render every Entry whose title contains that text, case-insensitive. An empty q shows no rows, not every row.',
          promptFa: 'GET /search/?q=py باید هر Entry را که عنوانش آن متن را دارد رندر کند، بدون حساسیت به حروف. q خالی هیچ سطری نشان ندهد، نه همه را.',
          hintEn: 'request.GET.get("q", "").strip() and Entry.objects.filter(title__icontains=q).',
          hintFa: 'request.GET.get("q", "").strip() و Entry.objects.filter(title__icontains=q).',
          lang: 'python',
          solution: `def search(request):\n    q = request.GET.get("q", "").strip()\n    entries = Entry.objects.filter(title__icontains=q) if q else Entry.objects.none()\n    return render(request, "encyclopedia/search.html", {"entries": entries, "query": q})`,
        },
      },
      {
        type: 'concept',
        en: 'You can now follow a request from the URL to the view, the model, and the template, and you can save a POST without a second accidental row. The next slides are the Wiki checklist: Markdown files, search, new, edit, random, then submit50.',
        fa: 'حالا می‌توانید یک درخواست را از آدرس تا ویو، مدل و قالب دنبال کنید و یک POST را بدون سطر تصادفی دوم ذخیره کنید. اسلایدهای بعد چک‌لیست Wiki است: فایل مارک‌داون، جستجو، ساخت، ویرایش، تصادفی، بعد submit50.',
      },
    ],
  },
]

export const djangoSlides = LESSONS.map((lesson) => ({
  titleEn: lesson.en.title,
  titleFa: lesson.fa.title,
  Component: function Cs50DjangoSlide() {
    return <LibraryLesson lesson={lesson} />
  },
}))
