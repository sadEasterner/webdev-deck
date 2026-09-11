import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'flow',
    en: { title: 'CRUD Is the Library’s Daily Work', kicker: 'Module 6 · create read update delete', lede: 'Admin is for staff. The public catalog needs pages for listing, adding, editing, and removing books — with HTML forms.' },
    fa: { title: 'CRUD کار روزانهٔ کتابخانه است', kicker: 'پردهٔ ۶ · ایجاد خواندن ویرایش حذف', lede: 'Admin برای کارکنان است. فهرست عمومی به صفحات فهرست، افزودن، ویرایش و حذف — با فرم HTML — نیاز دارد.' },
    why: {
      en: 'Every data-backed site is CRUD plus rules. Learn the full cycle once on Book; members and borrows will copy it.',
      fa: 'هر سایت داده‌محور CRUD به‌علاوهٔ قانون است. یک‌بار روی Book چرخه را یاد بگیرید؛ اعضا و امانت کپی می‌کنند.',
    },
    steps: [
      { label: 'Browser', en: 'GET or POST a URL.', fa: 'GET یا POST به یک URL.' },
      { label: 'URL', en: 'path() chooses the view.', fa: 'path() view را برمی‌گزیند.' },
      { label: 'View', en: 'Read POST, call the ORM, choose a template.', fa: 'POST را بخوان، ORM را صدا بزن، template را انتخاب کن.' },
      { label: 'Model', en: 'Book.objects… talks to SQL.', fa: 'Book.objects… با SQL حرف می‌زند.' },
      { label: 'Database', en: 'Row inserted, updated, or deleted.', fa: 'سطر درج، به‌روز یا حذف می‌شود.' },
      { label: 'Template', en: 'HTML response for the next screen.', fa: 'پاسخ HTML برای صفحهٔ بعد.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'The URL Map', kicker: 'Read vs write', lede: 'GET shows a page. POST changes data. Never delete with a GET link — browsers prefetch GET.' },
    fa: { title: 'نقشهٔ URL', kicker: 'خواندن در برابر نوشتن', lede: 'GET صفحه نشان می‌دهد. POST داده را عوض می‌کند. هرگز با لینک GET حذف نکنید — مرورگر GET را پیش‌بار می‌کند.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/urls.py',
    code: `urlpatterns = [\n    path("books/", views.book_list, name="book-list"),\n    path("books/add/", views.book_add, name="book-add"),\n    path("books/<int:pk>/", views.book_detail, name="book-detail"),\n    path("books/<int:pk>/edit/", views.book_edit, name="book-edit"),\n    path("books/<int:pk>/delete/", views.book_delete, name="book-delete"),\n]`,
    notes: [
      { line: 'books/add/', en: 'Static path above <int:pk> so “add” is not captured as an id.', fa: 'مسیر ثابت بالای <int:pk> تا «add» به‌عنوان id گرفته نشود.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'Create: GET form, POST save', kicker: 'Two methods, one view', lede: 'The same function shows the empty form and handles submit. csrf_token is required on POST forms.' },
    fa: { title: 'ایجاد: فرم GET، ذخیرهٔ POST', kicker: 'دو متد، یک view', lede: 'همان تابع فرم خالی را نشان می‌دهد و submit را هندل می‌کند. csrf_token روی فرم POST لازم است.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'views.book_add — student code',
    code: `from django.shortcuts import render, redirect\nfrom .models import Book\n\ndef book_add(request):\n    if request.method == "POST":\n        Book.objects.create(\n            title=request.POST["title"],\n            author=request.POST["author"],\n            published_year=request.POST["published_year"],\n        )\n        return redirect("book-list")\n    return render(request, "books/form.html")`,
    notes: [
      { line: 'request.POST', en: 'Form fields by name=. Module 8 will replace this with Form classes.', fa: 'فیلدهای فرم با name=. پردهٔ ۸ این را با کلاس Form عوض می‌کند.' },
      { line: 'redirect', en: 'Post/Redirect/Get — avoids duplicate books on refresh.', fa: 'Post/Redirect/Get — از کتاب تکراری با Refresh جلوگیری می‌کند.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'The HTML Form', kicker: 'method="post"', lede: '{% csrf_token %} is not decoration. Django rejects POST without it to stop cross-site tricks.' },
    fa: { title: 'فرم HTML', kicker: 'method="post"', lede: '{% csrf_token %} تزئین نیست. Django برای جلوگیری از حقهٔ cross-site، POST بدون آن را رد می‌کند.' },
    origin: 'student',
    codeLang: 'html',
    codeLabel: 'templates/books/form.html',
    code: `{% extends "base.html" %}\n{% block content %}\n<form method="post">\n  {% csrf_token %}\n  <label>Title <input name="title" required></label>\n  <label>Author <input name="author" required></label>\n  <label>Year <input name="published_year" type="number" required></label>\n  <button type="submit">Save</button>\n</form>\n{% endblock %}`,
  },
  {
    kind: 'code',
    en: { title: 'Update and Delete', kicker: 'Same table, different verbs', lede: 'Edit loads the row into the form. Delete should confirm with POST, not a GET link.' },
    fa: { title: 'ویرایش و حذف', kicker: 'همان جدول، فعل متفاوت', lede: 'ویرایش سطر را در فرم می‌گذارد. حذف باید با POST تأیید شود، نه لینک GET.' },
    origin: 'student',
    codeLang: 'python',
    code: `from django.shortcuts import get_object_or_404, redirect, render\nfrom .models import Book\n\ndef book_edit(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if request.method == "POST":\n        book.title = request.POST["title"]\n        book.author = request.POST["author"]\n        book.published_year = request.POST["published_year"]\n        book.save()\n        return redirect("book-detail", pk=book.pk)\n    return render(request, "books/form.html", {"book": book})\n\ndef book_delete(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if request.method == "POST":\n        book.delete()\n        return redirect("book-list")\n    return render(request, "books/confirm_delete.html", {"book": book})`,
  },
  {
    kind: 'try',
    en: { title: 'Walk the Whole Cycle', kicker: '🧪 Try it', lede: 'Do not skip delete. If add works but edit does not, your form probably has empty value= attributes.' },
    fa: { title: 'کل چرخه را راه بروید', kicker: '🧪 امتحان کنید', lede: 'حذف را رد نکنید. اگر افزودن کار کند و ویرایش نه، احتمالاً value= فرم خالی است.' },
    steps: [
      { en: 'GET /books/add/ → fill the form → you land on the list with a new row.', fa: 'GET /books/add/ → فرم را پر کنید → در فهرست سطر تازه ببینید.' },
      { en: 'Open detail, then edit, change the year, save.', fa: 'جزئیات را باز کنید، ویرایش، سال را عوض کنید، ذخیره.' },
      { en: 'Delete with a confirm page that POSTs.', fa: 'با صفحهٔ تأیید که POST می‌کند حذف کنید.' },
      { en: 'Refresh after runserver restart — CRUD data must remain.', fa: 'بعد از ری‌استارت runserver تازه کنید — دادهٔ CRUD باید بماند.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'CSRF verification failed', kicker: '🐛 Debug this', lede: 'The yellow Django error on submit is almost always a missing token — or a GET form that should be POST.' },
    fa: { title: 'CSRF verification failed', kicker: '🐛 این را دیباگ کنید', lede: 'خطای زرد جنگو هنگام submit تقریباً همیشه توکن جاافتاده است — یا فرمی که باید POST باشد GET است.' },
    debugEn: 'You click Save and Django blocks the request.',
    debugFa: 'Save را می‌زنید و Django درخواست را مسدود می‌کند.',
    codeLang: 'html',
    code: `<form method="post">\n  <!-- forgot csrf_token -->\n  <button>Save</button>\n</form>`,
    bugEn: 'Put {% csrf_token %} inside the form. If you still fail, check that the page was loaded from the same origin as the POST (not a screenshot of HTML).',
    bugFa: '{% csrf_token %} را داخل فرم بگذارید. اگر باز هم شکست، صفحه باید از همان origin که POST می‌شود لود شده باشد.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Book Search', kicker: '🎯 Your turn', lede: 'A catalog without search is a filing cabinet. Use a GET form so the query stays in the URL.' },
    fa: { title: 'چالش: جستجوی کتاب', kicker: '🎯 نوبت شما', lede: 'فهرست بدون جستجو کمد بایگانی است. از فرم GET استفاده کنید تا پرس‌وجو در URL بماند.' },
    challenge: {
      promptEn: 'On /books/, add ?q= that filters title or author with icontains.',
      promptFa: 'روی /books/ پارامتر ?q= بگذارید که title یا author را با icontains فیلتر کند.',
      hintEn: 'q = request.GET.get("q", "") then Book.objects.filter(title__icontains=q) (or Q objects for author too).',
      hintFa: 'q = request.GET.get("q", "") سپس filter(title__icontains=q) (یا Q برای author هم).',
      solution: `from django.db.models import Q\n\ndef book_list(request):\n    q = request.GET.get("q", "")\n    books = Book.objects.all()\n    if q:\n        books = books.filter(\n            Q(title__icontains=q) | Q(author__icontains=q)\n        )\n    return render(request, "books/list.html", {"books": books, "q": q})`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 6,
    en: { title: 'Module 6 Checkpoint', kicker: '✅ Book CRUD works', lede: 'You can now explain the full lifecycle without looking it up. Forms will get safer in Module 8 — the skeleton is done.' },
    fa: { title: 'ایست بازرسی پردهٔ ۶', kicker: '✅ CRUD کتاب کار می‌کند', lede: 'الان می‌توانید کل چرخه را بدون نگاه کردن توضیح دهید. فرم‌ها در پردهٔ ۸ امن‌تر می‌شوند — اسکلت آماده است.' },
    recap: [
      { en: 'GET displays; POST mutates; then redirect.', fa: 'GET نمایش می‌دهد؛ POST تغییر می‌دهد؛ بعد redirect.' },
      { en: 'csrf_token belongs on every POST form.', fa: 'csrf_token روی هر فرم POST لازم است.' },
      { en: 'get_object_or_404 prevents crashes on bad ids.', fa: 'get_object_or_404 از کرش روی id بد جلوگیری می‌کند.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'VI', 'libAct6Name')
