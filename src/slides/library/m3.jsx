import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'Pages Need HTML, Not Just Strings',
      kicker: 'Module 3 · 1 of 5 · templates',
      lede: 'HttpResponse("Hello") does not scale to a book list. Templates keep HTML out of Python. The request now reaches the Template stage.',
    },
    fa: {
      title: 'صفحه به HTML نیاز دارد، نه فقط یک رشته',
      kicker: 'فصل ۳ · ۱ از ۵ · قالب‌ها',
      lede: 'HttpResponse("Hello") برای فهرست کتاب کافی نیست. قالب، HTML را از پایتون جدا می‌کند. حالا درخواست به مرحلهٔ قالب می‌رسد.',
    },
    sections: [
      {
        type: 'why',
        en: 'If HTML lives inside views, every design tweak becomes a Python edit. Templates are the presentation layer.',
        fa: 'اگر HTML داخل ویو باشد، هر تغییر ظاهری می‌شود ویرایش پایتون. قالب لایهٔ نمایش است.',
      },
      {
        type: 'requestFlow',
        active: ['view', 'template', 'response'],
        animate: true,
        method: 'GET /books/',
      },
      {
        type: 'cards',
        cards: [
          { label: 'View', en: 'Business logic and data', fa: 'منطق و داده' },
          { label: 'Template', en: 'Presentation — HTML + tags', fa: 'نمایش — HTML به‌علاوهٔ تگ' },
          { label: 'Context', en: 'The dict the view hands the template', fa: 'دیکشنری‌ای که ویو به قالب می‌دهد' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Variables, for, and if',
      kicker: 'Module 3 · 2 of 5 · template language',
      lede: '{{ name }} prints a context value. Django escapes HTML so a book title cannot inject a script.',
    },
    fa: {
      title: 'متغیر، for و if',
      kicker: 'فصل ۳ · ۲ از ۵ · زبان قالب',
      lede: '{{ name }} مقدار زمینه را چاپ می‌کند. جنگو مقدار را escape می‌کند تا عنوان کتاب اسکریپت تزریق نکند.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'html',
        codeLabel: 'templates/books/list.html',
        code: `<h1>{{ heading }}</h1>\n\n{% for book in books %}\n  <article>\n    <h2>{{ book.title }}</h2>\n    <p>{{ book.author }} · {{ book.published_year }}</p>\n    {% if book.published_year > 2000 %}\n      <span>21st century</span>\n    {% endif %}\n  </article>\n{% empty %}\n  <p>No books yet.</p>\n{% endfor %}`,
        notes: [
          { line: '{{ heading }}', en: 'Looks up heading in the context dict.', fa: 'heading را در دیکشنری زمینه پیدا می‌کند.' },
          { line: '{% for %}', en: 'Loops over the list you passed as books.', fa: 'روی لیستی که با نام books دادید حلقه می‌زند.' },
          { line: '{% empty %}', en: 'Runs when the list is empty — good UX.', fa: 'وقتی لیست خالی است اجرا می‌شود — تجربهٔ کاربری خوب.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'base.html + Sample Books',
      kicker: 'Module 3 · 3 of 5 · inheritance',
      lede: 'Every library page shares a header. {% extends %} and {% block %} make one layout. Data still lives in memory for now.',
    },
    fa: {
      title: 'base.html + کتاب‌های نمونه',
      kicker: 'فصل ۳ · ۳ از ۵ · وراثت',
      lede: 'همهٔ صفحه‌های کتابخانه یک سربرگ دارند. {% extends %} و {% block %} یک طرح مشترک می‌سازند. داده فعلاً در حافظه است.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'html',
        codeLabel: 'templates/base.html + books/list.html',
        code: `{# base.html #}\n<!DOCTYPE html>\n<html lang="en">\n<head><title>{% block title %}Library{% endblock %}</title></head>\n<body>\n  <nav><a href="/books/">Books</a></nav>\n  <main>{% block content %}{% endblock %}</main>\n</body>\n</html>\n\n{# books/list.html #}\n{% extends "base.html" %}\n{% block title %}Books{% endblock %}\n{% block content %}\n  <h1>Catalog</h1>\n{% endblock %}`,
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/views.py — sample data',
        code: `BOOKS = [\n    {"id": 1, "title": "Clean Code", "author": "Robert C. Martin", "published_year": 2008},\n    {"id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "published_year": 1999},\n]\n\ndef book_list(request):\n    return render(request, "books/list.html", {"books": BOOKS, "heading": "Catalog"})\n\ndef book_detail(request, pk):\n    book = next(b for b in BOOKS if b["id"] == pk)\n    return render(request, "books/detail.html", {"book": book})`,
      },
    ],
  },
  {
    en: {
      title: 'Build the Pages — Fix Missing Templates',
      kicker: 'Module 3 · 4 of 5 · debug',
      lede: 'Put files under catalog/templates/… if APP_DIRS is True (Django default).',
    },
    fa: {
      title: 'صفحه‌ها را بسازید — قالب گم‌شده را درست کنید',
      kicker: 'فصل ۳ · ۴ از ۵ · عیب‌یابی',
      lede: 'اگر APP_DIRS روشن باشد (پیش‌فرض جنگو)، فایل‌ها را در catalog/templates/ بگذارید.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Create templates/base.html with a nav link to /books/.', fa: 'فایل templates/base.html را با لینک منو به /books/ بسازید.' },
          { en: 'Create books/list.html looping over books; link each row to /books/{{ book.id }}/.', fa: 'books/list.html را با حلقه روی books بسازید؛ هر ردیف را به /books/{{ book.id }}/ لینک کنید.' },
          { en: 'Create books/detail.html showing title, author, year.', fa: 'books/detail.html را برای عنوان، نویسنده و سال بسازید.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'render(..., "list.html") fails even though the file exists.',
        debugFa: 'render(..., "list.html") شکست می‌خورد با اینکه فایل هست.',
        codeLang: 'python',
        code: `return render(request, "list.html", {"books": BOOKS})\n# file is at catalog/templates/books/list.html`,
        bugEn: 'The template name must match the path under templates/: "books/list.html". Also confirm catalog is in INSTALLED_APPS.',
        bugFa: 'نام قالب باید با مسیر زیر templates/ یکی باشد: "books/list.html". catalog را هم در INSTALLED_APPS چک کنید.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Empty State',
      kicker: 'Module 3 · 5 of 5 · practice',
      lede: 'Beginners forget empty lists. {% empty %} is user experience. Books still vanish on restart — that pain is Module 4.',
    },
    fa: {
      title: 'تمرین: حالت خالی',
      kicker: 'فصل ۳ · ۵ از ۵ · تمرین',
      lede: 'مبتدی‌ها فهرست خالی را فراموش می‌کنند. {% empty %} پیام دوستانه برای کاربر است. کتاب‌ها هنوز با ری‌استارت ناپدید می‌شوند — درد فصل ۴.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Temporarily set BOOKS = [] and show a friendly “No books yet” message. Then restore the sample books.',
          promptFa: 'موقتاً BOOKS = [] بگذارید و پیام دوستانهٔ «هنوز کتابی نیست» نشان دهید. بعد کتاب‌های نمونه را برگردانید.',
          hintEn: 'Use {% empty %} inside {% for book in books %}.',
          hintFa: 'از {% empty %} داخل {% for book in books %} استفاده کنید.',
          lang: 'html',
          solution: `{% for book in books %}\n  <a href="/books/{{ book.id }}/">{{ book.title }}</a>\n{% empty %}\n  <p>No books yet.</p>\n{% endfor %}`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 3,
        recap: [
          { en: 'Context keys become {{ variables }}.', fa: 'کلیدهای context به {{ متغیر }} تبدیل می‌شوند.' },
          { en: '{% for %} and {% if %} belong in templates; heavy logic belongs in views.', fa: '{% for %} و {% if %} در قالب؛ منطق سنگین در ویو.' },
          { en: 'base.html + extends removes duplicated chrome.', fa: 'base.html و extends ظاهر تکراری صفحه را حذف می‌کنند.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'III', 'libAct3Name')
