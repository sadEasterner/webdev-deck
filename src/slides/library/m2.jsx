import { moduleSlides } from './ui'

const LESSONS = [
  {
    en: {
      title: 'How Django Picks a Function',
      kicker: 'Module 2 · 1 of 5 · URLs and views',
      lede: 'Your library will have many pages. Django needs a phone book: URL pattern → Python function. Watch the request stop at urls.py.',
    },
    fa: {
      title: 'جنگو چگونه تابع را انتخاب می‌کند',
      kicker: 'فصل ۲ · ۱ از ۵ · آدرس و ویو',
      lede: 'کتابخانه صفحه‌های زیادی خواهد داشت. جنگو به یک دفترچهٔ راهنما نیاز دارد: الگوی آدرس ← تابع پایتون. ببینید درخواست در urls.py می‌ایستد.',
    },
    sections: [
      {
        type: 'why',
        en: '/books/ and /books/1/ are different jobs. If both hit the same function with no id, you cannot show one book.',
        fa: '/books/ و /books/1/ کار متفاوت‌اند. اگر هر دو بدون id به یک تابع بروند، نمی‌توانید یک کتاب را نشان دهید.',
      },
      {
        type: 'requestFlow',
        active: ['urls', 'view'],
        animate: true,
        method: 'GET /books/1/',
      },
      {
        type: 'flow',
        steps: [
          { label: 'Incoming path', en: 'Example: /books/1/', fa: 'مثال: /books/1/' },
          { label: 'urlpatterns', en: 'Django tests each path() top to bottom.', fa: 'جنگو هر path() را از بالا به پایین می‌آزماید.' },
          { label: 'First match wins', en: 'That pattern calls its view.', fa: 'اولین الگوی جور، ویو خودش را صدا می‌زند.' },
          { label: 'View runs', en: 'The function receives request and URL bits.', fa: 'تابع request و تکه‌های URL را می‌گیرد.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'urls.py and views.py',
      kicker: 'Module 2 · 2 of 5 · wiring',
      lede: 'Keep catalog URLs inside the app, then include them from the project.',
    },
    fa: {
      title: 'urls.py و views.py',
      kicker: 'فصل ۲ · ۲ از ۵ · اتصال',
      lede: 'آدرس‌های catalog را داخل همان اپ بگذارید، بعد از پروژه با include وصل کنید.',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/urls.py  +  config/urls.py',
        code: `# catalog/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path("books/", views.book_list),\n    path("books/<int:pk>/", views.book_detail),\n    path("members/", views.member_list),\n]\n\n# config/urls.py\nfrom django.urls import include, path\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("", include("catalog.urls")),\n]`,
        notes: [
          { line: 'include()', en: 'Hands matching to catalog.urls. Keeps the project file small.', fa: 'ادامهٔ تطبیق را به catalog.urls می‌سپارد. فایل پروژه کوچک می‌ماند.' },
          { line: '<int:pk>', en: 'Captures a number and passes it as pk to the view.', fa: 'یک عدد می‌گیرد و به‌عنوان pk به ویو می‌دهد.' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'request, HttpResponse, and render()',
      kicker: 'Module 2 · 3 of 5 · the view',
      lede: 'request is dictionary-like: method, path, GET params — later POST and user. render() loads a template (Module 3).',
    },
    fa: {
      title: 'request، HttpResponse و render()',
      kicker: 'فصل ۲ · ۳ از ۵ · ویو',
      lede: 'request شبیه دیکشنری است: متد، مسیر، پارامترهای GET — بعداً POST و کاربر. render() قالب را بار می‌کند (فصل ۳).',
    },
    sections: [
      {
        type: 'code',
        origin: 'student',
        codeLang: 'python',
        codeLabel: 'catalog/views.py',
        code: `from django.http import HttpResponse\nfrom django.shortcuts import render\n\ndef book_list(request):\n    return HttpResponse(f"{request.method} {request.path}")\n\ndef book_detail(request, pk):\n    return HttpResponse(f"Book #{pk}")\n\n# Later (Module 3):\n# return render(request, "books/list.html", {"title": "Catalog"})`,
        notes: [
          { line: 'request.method', en: 'Usually GET when you type a URL or click a link.', fa: 'معمولاً GET وقتی URL را تایپ یا روی لینک کلیک می‌کنید.' },
          { line: 'pk', en: 'Comes from the URL, not from the database yet.', fa: 'از URL می‌آید، هنوز از پایگاه‌داده نیست.' },
          { line: 'render()', en: 'Signature: render(request, template_name, context).', fa: 'امضا: render(request, template_name, context).' },
        ],
      },
    ],
  },
  {
    en: {
      title: 'Wire It — Watch Order Bugs',
      kicker: 'Module 2 · 4 of 5 · debug',
      lede: 'Use fake text responses. Routing is the lesson. Order in urlpatterns matters.',
    },
    fa: {
      title: 'وصل کنید — مراقب ترتیب باشید',
      kicker: 'فصل ۲ · ۴ از ۵ · عیب‌یابی',
      lede: 'پاسخ متنی ساختگی کافی است. موضوع این فصل مسیرهاست. ترتیب urlpatterns مهم است.',
    },
    sections: [
      {
        type: 'try',
        steps: [
          { en: 'Create catalog/urls.py and include it from config/urls.py.', fa: 'فایل catalog/urls.py را بسازید و از config/urls.py با include وصل شوید.' },
          { en: 'Add book_list, book_detail, member_list with short HttpResponse text.', fa: 'viewهای book_list، book_detail و member_list را با متن کوتاه بنویسید.' },
          { en: 'Visit /books/, /books/1/, /members/. Change pk and watch the number change.', fa: 'آدرس‌های /books/، /books/1/ و /members/ را باز کنید. pk را عوض کنید و عدد را ببینید.' },
        ],
      },
      {
        type: 'debug',
        debugEn: '/books/add/ shows “Book #0” or 404 instead of an add page.',
        debugFa: '/books/add/ به‌جای صفحهٔ افزودن، «Book #0» یا ۴۰۴ نشان می‌دهد.',
        codeLang: 'python',
        code: `urlpatterns = [\n    path("books/<str:pk>/", views.book_detail),  # "add" becomes pk!\n    path("books/add/", views.book_add),\n]`,
        bugEn: 'Put static paths (books/add/) ABOVE converter paths. <int:pk> will not match "add", but <str:pk> will.',
        bugFa: 'مسیرهای ثابت (books/add/) را بالای converter بگذارید. <int:pk> با «add» جور نمی‌شود، ولی <str:pk> می‌شود.',
      },
    ],
  },
  {
    en: {
      title: 'Challenge: Named URLs',
      kicker: 'Module 2 · 5 of 5 · practice',
      lede: 'Names let templates and redirects say “book list” instead of hard-coding /books/.',
    },
    fa: {
      title: 'تمرین: نام‌گذاری آدرس‌ها',
      kicker: 'فصل ۲ · ۵ از ۵ · تمرین',
      lede: 'با نام‌گذاری آدرس، قالب و redirect می‌توانند به‌جای نوشتن مستقیم /books/ بگویند «فهرست کتاب».',
    },
    sections: [
      {
        type: 'challenge',
        challenge: {
          promptEn: 'Give each path a name= and add GET /about/ that uses a view. Visit all four library routes.',
          promptFa: 'به هر path یک name= بدهید و GET /about/ با یک ویو اضافه کنید. هر چهار مسیر کتابخانه را باز کنید.',
          hintEn: 'path("books/", views.book_list, name="book-list")',
          hintFa: 'path("books/", views.book_list, name="book-list")',
          solution: `urlpatterns = [\n    path("books/", views.book_list, name="book-list"),\n    path("books/<int:pk>/", views.book_detail, name="book-detail"),\n    path("members/", views.member_list, name="member-list"),\n    path("about/", views.about, name="about"),\n]`,
        },
      },
      {
        type: 'checkpoint',
        moduleId: 2,
        recap: [
          { en: 'urlpatterns is a top-to-bottom search.', fa: 'urlpatterns از بالا به پایین جستجو می‌شود.' },
          { en: 'Converters like <int:pk> pass extra arguments to the view.', fa: 'مبدل‌هایی مثل <int:pk> آرگومان اضافه به ویو می‌دهند.' },
          { en: 'include() keeps app URLs inside the app.', fa: 'include() آدرس‌های اپ را داخل همان اپ نگه می‌دارد.' },
        ],
      },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'II', 'libAct2Name')
