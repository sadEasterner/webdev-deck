import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'flow',
    en: { title: 'How Django Picks a Function', kicker: 'Module 2 · URLs and views', lede: 'Your library will have many pages. Django needs a phone book: URL pattern → Python function.' },
    fa: { title: 'Django چگونه تابع را انتخاب می‌کند', kicker: 'پردهٔ ۲ · URL و view', lede: 'کتابخانه صفحه‌های زیادی خواهد داشت. Django به دفترچه تلفن نیاز دارد: الگوی URL ← تابع Python.' },
    why: {
      en: '/books/ and /books/1/ are different jobs. If both hit the same function with no id, you cannot show one book.',
      fa: '/books/ و /books/1/ کار متفاوت‌اند. اگر هر دو بدون id به یک تابع بروند، نمی‌توانید یک کتاب را نشان دهید.',
    },
    steps: [
      { label: 'Incoming path', en: 'Example: /books/1/', fa: 'مثال: /books/1/' },
      { label: 'urlpatterns', en: 'Django tests each path() from top to bottom.', fa: 'Django هر path() را از بالا به پایین می‌آزماید.' },
      { label: 'First match wins', en: 'The first pattern that fits calls its view.', fa: 'اولین الگوی جور، view خودش را صدا می‌زند.' },
      { label: 'View runs', en: 'The function receives request (and extra URL bits).', fa: 'تابع request (و تکه‌های اضافهٔ URL) را می‌گیرد.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'urls.py and views.py', kicker: 'The two files you will live in', lede: 'Keep catalog URLs inside the app, then include them from the project.' },
    fa: { title: 'urls.py و views.py', kicker: 'دو فایلی که در آن‌ها زندگی می‌کنید', lede: 'URLهای catalog را داخل اپ بگذارید، بعد از پروژه include کنید.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'Split URLs — student code',
    code: `# catalog/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path("books/", views.book_list),\n    path("books/<int:pk>/", views.book_detail),\n    path("members/", views.member_list),\n]\n\n# config/urls.py\nfrom django.urls import include, path\n\nurlpatterns = [\n    path("admin/", admin.site.urls),\n    path("", include("catalog.urls")),\n]`,
    notes: [
      { line: 'include()', en: 'Hands matching to catalog.urls. Keeps the project file small.', fa: 'ادامهٔ تطبیق را به catalog.urls می‌سپارد. فایل پروژه کوچک می‌ماند.' },
      { line: '<int:pk>', en: 'Captures a number and passes it as pk to the view.', fa: 'یک عدد می‌گیرد و به‌عنوان pk به view می‌دهد.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'request and HttpResponse', kicker: 'What the view actually receives', lede: 'request is a dictionary-like object: method, path, GET params, later POST and user.' },
    fa: { title: 'request و HttpResponse', kicker: 'view واقعاً چه می‌گیرد', lede: 'request شبیه dict است: method، path، پارامترهای GET، بعداً POST و user.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/views.py',
    code: `from django.http import HttpResponse\n\ndef book_list(request):\n    return HttpResponse(\n        f"{request.method} {request.path}"\n    )\n\ndef book_detail(request, pk):\n    return HttpResponse(f"Book #{pk}")`,
    notes: [
      { line: 'request.method', en: 'Usually GET when you type a URL or click a link.', fa: 'معمولاً GET وقتی URL را تایپ یا روی لینک کلیک می‌کنید.' },
      { line: 'pk', en: 'Comes from the URL, not from the database yet.', fa: 'از URL می‌آید، هنوز از پایگاه‌داده نیست.' },
    ],
  },
  {
    kind: 'code',
    en: { title: 'render() When You Want HTML', kicker: 'A preview of templates', lede: 'HttpResponse is raw. render() loads a template file and fills it with a context dict.' },
    fa: { title: 'render() وقتی HTML می‌خواهید', kicker: 'پیش‌نمایش template', lede: 'HttpResponse خام است. render() یک فایل template را با یک dict زمینه پر می‌کند.' },
    concept: {
      en: 'You will fully learn templates in Module 3. Know the signature now: render(request, template_name, context).',
      fa: 'template را کامل در پردهٔ ۳ می‌آموزید. الان امضا را بدانید: render(request, template_name, context).',
    },
    origin: 'student',
    codeLang: 'python',
    code: `from django.shortcuts import render\n\ndef book_list(request):\n    return render(request, "books/list.html", {\n        "title": "Library catalog",\n    })`,
  },
  {
    kind: 'try',
    en: { title: 'Wire the Library URLs', kicker: '🧪 Try it', lede: 'Use fake text responses. Data comes later. Routing is the lesson.' },
    fa: { title: 'URLهای کتابخانه را وصل کنید', kicker: '🧪 امتحان کنید', lede: 'پاسخ متنی جعلی کافی است. داده بعداً می‌آید. درس این پرده مسیرهاست.' },
    steps: [
      { en: 'Create catalog/urls.py and include it from config/urls.py.', fa: 'catalog/urls.py را بسازید و از config/urls.py اینکلود کنید.' },
      { en: 'Add book_list, book_detail, member_list views that return short HttpResponse text.', fa: 'viewهای book_list، book_detail و member_list را با متن کوتاه HttpResponse بنویسید.' },
      { en: 'Visit /books/, /books/1/, and /members/.', fa: 'آدرس‌های /books/، /books/1/ و /members/ را باز کنید.' },
      { en: 'Change pk in the URL and confirm the number in the response changes.', fa: 'pk را در URL عوض کنید و ببینید عدد پاسخ عوض می‌شود.' },
    ],
  },
  {
    kind: 'debug',
    en: { title: 'NoReverseMatch and 404', kicker: '🐛 Debug this', lede: 'Order in urlpatterns matters. A greedy pattern can steal a more specific one.' },
    fa: { title: 'NoReverseMatch و ۴۰۴', kicker: '🐛 این را دیباگ کنید', lede: 'ترتیب urlpatterns مهم است. الگوی حریص می‌تواند مسیر دقیق‌تر را بدزدد.' },
    debugEn: '/books/add/ shows “Book #0” or 404 instead of an add page.',
    debugFa: '/books/add/ به‌جای صفحهٔ افزودن، «Book #0» یا ۴۰۴ نشان می‌دهد.',
    codeLang: 'python',
    code: `urlpatterns = [\n    path("books/<int:pk>/", views.book_detail),\n    path("books/add/", views.book_add),  # never reached if pk ate "add"?\n    # <int:pk> does NOT match "add" — ints only.\n    # The real trap is <str:pk> or a missing include().\n]`,
    bugEn: 'If you used <str:pk>, "add" becomes a pk. Put static paths (books/add/) ABOVE converter paths. Also confirm include("catalog.urls").',
    bugFa: 'اگر <str:pk> گذاشته باشید، "add" می‌شود pk. مسیرهای ثابت (books/add/) را بالای converter بگذارید. include("catalog.urls") را هم چک کنید.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Named URLs', kicker: '🎯 Your turn', lede: 'Names let templates and redirects say “book list” instead of hard-coding /books/.' },
    fa: { title: 'چالش: URL نام‌دار', kicker: '🎯 نوبت شما', lede: 'نام‌ها به template و redirect اجازه می‌دهند به‌جای /books/ سخت، «فهرست کتاب» بگویند.' },
    challenge: {
      promptEn: 'Give each path a name= and add GET /about/ that uses a view. Visit all four library routes.',
      promptFa: 'به هر path یک name= بدهید و GET /about/ با یک view اضافه کنید. هر چهار مسیر کتابخانه را باز کنید.',
      hintEn: 'path("books/", views.book_list, name="book-list")',
      hintFa: 'path("books/", views.book_list, name="book-list")',
      solution: `urlpatterns = [\n    path("books/", views.book_list, name="book-list"),\n    path("books/<int:pk>/", views.book_detail, name="book-detail"),\n    path("members/", views.member_list, name="member-list"),\n    path("about/", views.about, name="about"),\n]`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 2,
    en: { title: 'Module 2 Checkpoint', kicker: '✅ Routing works', lede: 'You can explain why /books/1/ calls book_detail with pk=1.' },
    fa: { title: 'ایست بازرسی پردهٔ ۲', kicker: '✅ مسیرها کار می‌کنند', lede: 'می‌توانید توضیح دهید چرا /books/1/ تابع book_detail را با pk=1 صدا می‌زند.' },
    recap: [
      { en: 'urlpatterns is a top-to-bottom search.', fa: 'urlpatterns از بالا به پایین جستجو می‌شود.' },
      { en: 'Converters like <int:pk> pass extra arguments to the view.', fa: 'مبدل‌هایی مثل <int:pk> آرگومان اضافه به view می‌دهند.' },
      { en: 'include() keeps app URLs inside the app.', fa: 'include() URLهای اپ را داخل همان اپ نگه می‌دارد.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'II', 'libAct2Name')
