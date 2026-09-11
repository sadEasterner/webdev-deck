import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'CRUD Is the Library’s Daily Work',
      kicker: 'Module 6 · 1 of 5 · create read update delete',
      lede: 'Admin is for staff. The public catalog needs pages for listing, adding, editing, and removing books — with HTML forms. Follow a full POST around the loop.',
    },
    fa: {
      title: 'کار هرروزهٔ کتابخانه: ایجاد تا حذف',
      kicker: 'فصل ۶ · ۱ از ۵ · ایجاد خواندن ویرایش حذف',
      lede: 'پنل برای کارکنان است. فهرست عمومی به صفحه‌هایی برای دیدن، افزودن، ویرایش و حذف نیاز دارد. یک POST کامل را دور حلقه دنبال کنید.',
    },
    sections: [
      {
        type: 'why',
        en: 'Every data-backed site is CRUD plus rules. Learn the full cycle once on Book; members and borrows will copy it.',
        fa: 'تقریباً هر سایت داده‌ای همین کار را می‌کند به‌علاوهٔ چند قانون. یک‌بار روی Book یاد بگیرید؛ اعضا و امانت از روی آن کپی می‌شوند.',
      },
      {
        type: 'requestFlow',
        active: ['browser', 'urls', 'view', 'model', 'db', 'template', 'response'],
        animate: true,
        method: 'POST /books/add/',
      },
      {
        type: 'concept',
        en: 'GET displays a page. POST changes data. Never delete with a GET link — browsers may prefetch GET.',
        fa: 'GET صفحه را نشان می‌دهد. POST داده را عوض می‌کند. هرگز با لینک GET حذف نکنید؛ مرورگر ممکن است GET را خودش صدا بزند.',
      },
    ],
  },
  {
    en: {
      title: 'URL Map + Create View',
      kicker: 'Module 6 · 2 of 5 · build',
      lede: 'The same function shows the empty form and handles submit. csrf_token is required on POST forms.',
    },
    fa: {
      title: 'نقشهٔ URL + ویو ایجاد',
      kicker: 'فصل ۶ · ۲ از ۵ · ساخت',
      lede: 'همان تابع هم فرم خالی را نشان می‌دهد هم ارسال را مدیریت می‌کند. روی فرم POST حتماً csrf_token بگذارید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'urls + book_add',
        code: `urlpatterns = [\n    path("books/", views.book_list, name="book-list"),\n    path("books/add/", views.book_add, name="book-add"),  # above <int:pk>\n    path("books/<int:pk>/", views.book_detail, name="book-detail"),\n    path("books/<int:pk>/edit/", views.book_edit, name="book-edit"),\n    path("books/<int:pk>/delete/", views.book_delete, name="book-delete"),\n]\n\ndef book_add(request):\n    if request.method == "POST":\n        Book.objects.create(\n            title=request.POST["title"],\n            author=request.POST["author"],\n            published_year=request.POST["published_year"],\n        )\n        return redirect("book-list")\n    return render(request, "books/form.html")`,
        notes: [
          { line: 'books/add/', en: 'Static path above <int:pk> so “add” is not captured as an id.', fa: 'مسیر ثابت بالای <int:pk> تا «add» به‌عنوان id گرفته نشود.' },
          { line: 'redirect', en: 'Post/Redirect/Get — avoids duplicate books on refresh.', fa: 'Post/Redirect/Get — از کتاب تکراری با Refresh جلوگیری می‌کند.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Form Template + Edit + Delete',
      kicker: 'Module 6 · 3 of 5 · build',
      lede: '{% csrf_token %} is not decoration. Edit loads the row; delete confirms with POST.',
    },
    fa: {
      title: 'قالب فرم + ویرایش + حذف',
      kicker: 'فصل ۶ · ۳ از ۵ · ساخت',
      lede: '{% csrf_token %} تزئین نیست. ویرایش سطر را در فرم می‌گذارد؛ حذف با POST تأیید می‌شود.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'html',
        codeLabel: 'templates/books/form.html',
        code: `{% extends "base.html" %}\n{% block content %}\n<form method="post">\n  {% csrf_token %}\n  <label>Title <input name="title" required></label>\n  <label>Author <input name="author" required></label>\n  <label>Year <input name="published_year" type="number" required></label>\n  <button type="submit">Save</button>\n</form>\n{% endblock %}`,
      },
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'edit + delete',
        code: `def book_edit(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if request.method == "POST":\n        book.title = request.POST["title"]\n        book.author = request.POST["author"]\n        book.published_year = request.POST["published_year"]\n        book.save()\n        return redirect("book-detail", pk=book.pk)\n    return render(request, "books/form.html", {"book": book})\n\ndef book_delete(request, pk):\n    book = get_object_or_404(Book, pk=pk)\n    if request.method == "POST":\n        book.delete()\n        return redirect("book-list")\n    return render(request, "books/confirm_delete.html", {"book": book})`,
      },
    ],
  },
  {
    en: {
      title: 'Walk the Cycle — CSRF Failures',
      kicker: 'Module 6 · 4 of 5 · debug',
      lede: 'Do not skip delete. If add works but edit does not, your form probably has empty value= attributes.',
    },
    fa: {
      title: 'کل مسیر را طی کنید — خطای CSRF',
      kicker: 'فصل ۶ · ۴ از ۵ · عیب‌یابی',
      lede: 'حذف را جا نیندازید. اگر افزودن کار کند و ویرایش نه، معمولاً مقدارهای فرم خالی‌اند.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'GET /books/add/ → fill form → land on list with a new row.', fa: 'GET /books/add/ → فرم را پر کنید → در فهرست سطر تازه ببینید.' },
          { en: 'Open detail, edit the year, save. Delete with a confirm page that POSTs.', fa: 'جزئیات را باز کنید، سال را ویرایش کنید، ذخیره. با صفحهٔ تأیید که POST می‌کند حذف کنید.' },
          { en: 'Restart runserver — CRUD data must remain.', fa: 'runserver را دوباره راه بیندازید — دادهٔ CRUD باید بماند.' },
        ],
      },
      {
        type: 'debug',
        debugEn: 'You click Save and Django blocks the request with a yellow CSRF error.',
        debugFa: 'Save را می‌زنید و جنگو با خطای زرد CSRF درخواست را مسدود می‌کند.',
        codeLang: 'html',
        code: `<form method="post">\n  <!-- forgot csrf_token -->\n  <button>Save</button>\n</form>`,
        bugEn: 'Put {% csrf_token %} inside the form. The page must be loaded from the same origin as the POST.',
        bugFa: '{% csrf_token %} را داخل فرم بگذارید. صفحه باید از همان origin که POST می‌شود لود شده باشد.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Book Search',
      kicker: 'Module 6 · 5 of 5 · practice',
      lede: 'Use a GET form so the query stays in the URL. Forms will get safer in Module 8 — the skeleton is done.',
    },
    fa: {
      title: 'تمرین: جستجوی کتاب',
      kicker: 'فصل ۶ · ۵ از ۵ · تمرین',
      lede: 'از فرم GET استفاده کنید تا عبارت جستجو در آدرس بماند. فرم‌ها در فصل ۸ امن‌تر می‌شوند؛ اسکلت آماده است.',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'On /books/, add ?q= that filters title or author with icontains.',
          promptFa: 'روی /books/ پارامتر ?q= بگذارید که title یا author را با icontains فیلتر کند.',
          hintEn: 'q = request.GET.get("q", "") then Q(title__icontains=q) | Q(author__icontains=q)',
          hintFa: 'q = request.GET.get("q", "") سپس Q برای title و author',
          solution: `from django.db.models import Q\n\ndef book_list(request):\n    q = request.GET.get("q", "")\n    books = Book.objects.all()\n    if q:\n        books = books.filter(Q(title__icontains=q) | Q(author__icontains=q))\n    return render(request, "books/list.html", {"books": books, "q": q})`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 6,
        recap: [
          { en: 'GET displays; POST mutates; then redirect.', fa: 'GET نمایش می‌دهد؛ POST تغییر می‌دهد؛ بعد redirect.' },
          { en: 'csrf_token belongs on every POST form.', fa: 'csrf_token روی هر فرم POST لازم است.' },
          { en: 'get_object_or_404 prevents crashes on bad ids.', fa: 'get_object_or_404 از کرش روی id بد جلوگیری می‌کند.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'VI', 'libAct6Name')
