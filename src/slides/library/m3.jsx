import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'Pages Need HTML, Not Just Strings', kicker: 'Module 3 · templates', lede: 'HttpResponse("Hello") does not scale to a book list. Templates keep HTML out of Python.' },
    fa: { title: 'صفحه به HTML نیاز دارد نه فقط رشته', kicker: 'پردهٔ ۳ · template', lede: 'HttpResponse("Hello") برای فهرست کتاب کافی نیست. Template، HTML را از Python جدا می‌کند.' },
    why: {
      en: 'If HTML lives inside views, every design tweak becomes a Python edit. Templates are the presentation layer.',
      fa: 'اگر HTML داخل view باشد، هر تغییر ظاهری ویرایش Python می‌شود. Template لایهٔ نمایش است.',
    },
    cards: [
      { label: 'View', en: 'Business logic and data', fa: 'منطق و داده' },
      { label: 'Template', en: 'Presentation — HTML + tags', fa: 'نمایش — HTML به‌علاوهٔ تگ' },
      { label: 'Context', en: 'The dict the view hands the template', fa: 'dictای که view به template می‌دهد' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Template Files and Context', kicker: 'variables', lede: '{{ name }} prints a context value. Django escapes HTML so a book title cannot inject a script.' },
    fa: { title: 'فایل Template و Context', kicker: 'متغیرها', lede: '{{ name }} مقدار زمینه را چاپ می‌کند. Django مقدار را escape می‌کند تا عنوان کتاب اسکریپت تزریق نکند.' },
    origin: 'student',
    codeLang: 'html',
    codeLabel: 'templates/books/list.html',
    code: `<!-- catalog/views.py -->\n# return render(request, "books/list.html", {"heading": "Books"})\n\n<h1>{{ heading }}</h1>`,
    notes: [
      { line: '{{ heading }}', en: 'Looks up heading in the context dict.', fa: 'heading را در dict زمینه پیدا می‌کند.' },
      { line: 'render()', en: 'Third argument is the context. Keys become template variables.', fa: 'آرگومان سوم context است. کلیدها متغیر template می‌شوند.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'for and if', kicker: 'Lists of books', lede: 'Use realistic sample data in the view until the database exists.' },
    fa: { title: 'for و if', kicker: 'فهرست کتاب‌ها', lede: 'تا وقتی پایگاه‌داده نیست، دادهٔ نمونهٔ واقعی در view بگذارید.' },
    origin: 'student',
    codeLang: 'html',
    codeLabel: 'books/list.html',
    code: `{% for book in books %}\n  <article>\n    <h2>{{ book.title }}</h2>\n    <p>{{ book.author }} · {{ book.published_year }}</p>\n    {% if book.published_year > 2000 %}\n      <span>21st century</span>\n    {% endif %}\n  </article>\n{% empty %}\n  <p>No books yet.</p>\n{% endfor %}`,
    notes: [
      { line: '{% for %}', en: 'Loops over the list you passed as books.', fa: 'روی listای که با نام books دادید حلقه می‌زند.' },
      { line: '{% if %}', en: 'Python-like tests, but this is template language — keep logic small.', fa: 'شبیه Python است اما زبان template است — منطق را کوچک نگه دارید.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'base.html Inheritance', kicker: 'Don’t repeat the nav', lede: 'Every library page shares a header. {% extends %} and {% block %} make one layout.' },
    fa: { title: 'وراثت base.html', kicker: 'ناو را تکرار نکنید', lede: 'همهٔ صفحات کتابخانه یک هدر دارند. {% extends %} و {% block %} یک قالب می‌سازند.' },
    origin: 'student',
    codeLang: 'html',
    codeLabel: 'templates/base.html + books/list.html',
    code: `{# templates/base.html #}\n<!DOCTYPE html>\n<html lang="en">\n<head><title>{% block title %}Library{% endblock %}</title></head>\n<body>\n  <nav><a href="/books/">Books</a></nav>\n  <main>{% block content %}{% endblock %}</main>\n</body>\n</html>\n\n{# templates/books/list.html #}\n{% extends "base.html" %}\n{% block title %}Books{% endblock %}\n{% block content %}\n  <h1>Catalog</h1>\n{% endblock %}`,
  },
  {
    kind: 'code',
    en: { title: 'Sample Catalog Data', kicker: 'Still in memory', lede: 'This list dies when the server restarts. That pain is exactly why Module 4 exists.' },
    fa: { title: 'دادهٔ نمونهٔ فهرست', kicker: 'هنوز در حافظه', lede: 'این list با خاموش شدن سرور می‌میرد. همان درد دلیل پردهٔ ۴ است.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/views.py — student code',
    code: `from django.shortcuts import render\n\nBOOKS = [\n    {"id": 1, "title": "Clean Code", "author": "Robert C. Martin", "published_year": 2008},\n    {"id": 2, "title": "The Pragmatic Programmer", "author": "Andrew Hunt", "published_year": 1999},\n]\n\ndef book_list(request):\n    return render(request, "books/list.html", {"books": BOOKS})\n\ndef book_detail(request, pk):\n    book = next(b for b in BOOKS if b["id"] == pk)\n    return render(request, "books/detail.html", {"book": book})`,
  },
  {
    kind: 'try',
    en: { title: 'Build list.html and detail.html', kicker: '🧪 Try it', lede: 'TEMPLATES already search app folders if APP_DIRS is True (Django default). Put files in catalog/templates/...' },
    fa: { title: 'list.html و detail.html را بسازید', kicker: '🧪 امتحان کنید', lede: 'اگر APP_DIRS روشن باشد (پیش‌فرض Django)، فایل‌ها را در catalog/templates/ بگذارید.' },
    steps: [
      { en: 'Create templates/base.html with a nav link to /books/.', fa: 'templates/base.html را با لینک ناو به /books/ بسازید.' },
      { en: 'Create books/list.html looping over books.', fa: 'books/list.html را با حلقه روی books بسازید.' },
      { en: 'Create books/detail.html showing title, author, year.', fa: 'books/detail.html را برای عنوان، نویسنده و سال بسازید.' },
      { en: 'Link each list row to /books/{{ book.id }}/.', fa: 'هر ردیف فهرست را به /books/{{ book.id }}/ لینک کنید.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'TemplateDoesNotExist', kicker: '🐛 Debug this', lede: 'Django looks in app template folders and DIRS. A typo in the path is the usual culprit.' },
    fa: { title: 'TemplateDoesNotExist', kicker: '🐛 این را دیباگ کنید', lede: 'Django پوشهٔ template اپ و DIRS را می‌گردد. معمولاً مسیر اشتباه است.' },
    debugEn: 'render(..., "list.html") fails even though the file exists.',
    debugFa: 'render(..., "list.html") شکست می‌خورد با اینکه فایل هست.',
    codeLang: 'python',
    code: `return render(request, "list.html", {"books": BOOKS})\n# file is at catalog/templates/books/list.html`,
    bugEn: 'The template name must match the path under templates/: "books/list.html". Also confirm catalog is in INSTALLED_APPS.',
    bugFa: 'نام template باید با مسیر زیر templates/ یکی باشد: "books/list.html". catalog را هم در INSTALLED_APPS چک کنید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Empty State', kicker: '🎯 Your turn', lede: 'Beginners forget empty lists. {% empty %} is user experience.' },
    fa: { title: 'چالش: حالت خالی', kicker: '🎯 نوبت شما', lede: 'مبتدی‌ها list خالی را فراموش می‌کنند. {% empty %} تجربهٔ کاربری است.' },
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
    kind: 'checkpoint',
    moduleId: 3,
    en: { title: 'Module 3 Checkpoint', kicker: '✅ HTML from data', lede: 'You can show a list of books. They still vanish on restart — that is the next problem.' },
    fa: { title: 'ایست بازرسی پردهٔ ۳', kicker: '✅ HTML از روی داده', lede: 'می‌توانید فهرست کتاب نشان دهید. هنوز با ری‌استارت ناپدید می‌شوند — مسئلهٔ بعدی همین است.' },
    recap: [
      { en: 'Context keys become {{ variables }}.', fa: 'کلیدهای context به {{ متغیر }} تبدیل می‌شوند.' },
      { en: '{% for %} and {% if %} belong in templates, heavy logic belongs in views.', fa: '{% for %} و {% if %} در template؛ منطق سنگین در view.' },
      { en: 'base.html + extends removes duplicated chrome.', fa: 'base.html و extends ظاهر تکراری را حذف می‌کند.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'III', 'libAct3Name')
