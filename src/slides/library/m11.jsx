import { moduleSlides } from './ui'

const LESSONS = [
  {
    kind: 'cards',
    en: { title: 'HTML Is Not the Only Client', kicker: 'Module 11 · building an API', lede: 'The library website returns HTML. A mobile app or a React catalog wants JSON. That is an API: the same database, a different response shape.' },
    fa: { title: 'HTML تنها کلاینت نیست', kicker: 'پردهٔ ۱۱ · ساخت API', lede: 'وب‌سایت کتابخانه HTML برمی‌گرداند. اپ موبایل یا فهرست React، JSON می‌خواهد. API یعنی همان پایگاه‌داده، شکل پاسخ متفاوت.' },
    why: {
      en: 'Learn this after HTML Django, or you will think APIs are how all Django works. They are an extra door, not a replacement.',
      fa: 'این را بعد از Djangoِ HTML یاد بگیرید، وگرنه فکر می‌کنید API همان کل Django است. درِ اضافه است، جایگزین نه.',
    },
    cards: [
      { label: 'Traditional', en: 'Browser → Django → HTML', fa: 'مرورگر ← Django ← HTML' },
      { label: 'API', en: 'React / mobile → JSON → DRF → database', fa: 'React / موبایل ← JSON ← DRF ← پایگاه‌داده' },
    ],
  },
  {
    kind: 'flow',
    en: { title: 'HTTP Status Codes Matter More', kicker: 'Machines read codes', lede: 'A browser user can read “please log in”. An API client looks at 401 vs 404 vs 400.' },
    fa: { title: 'کد وضعیت HTTP مهم‌تر می‌شود', kicker: 'ماشین کد را می‌خواند', lede: 'کاربر مرورگر «وارد شوید» را می‌خواند. کلاینت API به ۴۰۱ و ۴۰۴ و ۴۰۰ نگاه می‌کند.' },
    steps: [
      { label: '200', en: 'GET success', fa: 'موفقیت GET' },
      { label: '201', en: 'POST created a book', fa: 'POST کتاب ساخت' },
      { label: '204', en: 'DELETE succeeded, empty body', fa: 'DELETE موفق، بدنه خالی' },
      { label: '400', en: 'Validation failed', fa: 'اعتبارسنجی شکست' },
      { label: '404', en: 'Unknown id', fa: 'id ناشناس' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'Install DRF', kicker: '🧪 Try it', lede: 'Django REST Framework is a package. Add it to INSTALLED_APPS like any other app.' },
    fa: { title: 'نصب DRF', kicker: '🧪 امتحان کنید', lede: 'Django REST Framework یک بسته است. مثل هر اپ به INSTALLED_APPS اضافه کنید.' },
    steps: [
      { en: 'pip install djangorestframework', fa: 'pip install djangorestframework' },
      { en: 'Add "rest_framework" to INSTALLED_APPS', fa: '"rest_framework" را به INSTALLED_APPS اضافه کنید' },
      { en: 'Include API urls under path("api/", ...)', fa: 'URLهای API را زیر path("api/", ...) بگذارید' },
    ],
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'settings.py snippet',
    code: `INSTALLED_APPS = [\n    # ...\n    "rest_framework",\n    "catalog",\n]`,
  },
  {
    kind: 'code',
    en: { title: 'Serializer: Model ↔ JSON', kicker: 'The form of APIs', lede: 'A serializer is to JSON what a ModelForm is to HTML forms: validate in, render out.' },
    fa: { title: 'Serializer: مدل ↔ JSON', kicker: 'فرمِ API', lede: 'Serializer برای JSON همان نقش ModelForm برای فرم HTML را دارد: ورود را اعتبارسنجی، خروج را رندر.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/serializers.py',
    code: `from rest_framework import serializers\nfrom .models import Book\n\nclass BookSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Book\n        fields = ["id", "title", "author", "published_year", "available"]`,
  },
  {
    kind: 'code',
    en: { title: 'ViewSet + Router = CRUD Endpoints', kicker: 'GET POST PUT DELETE', lede: 'One class can expose the collection and the instance. The router writes the URL patterns.' },
    fa: { title: 'ViewSet + Router = endpointهای CRUD', kicker: 'GET POST PUT DELETE', lede: 'یک کلاس مجموعه و نمونه را نشان می‌دهد. router الگوهای URL را می‌نویسد.' },
    origin: 'student',
    codeLang: 'python',
    codeLabel: 'catalog/api.py + urls',
    code: `from rest_framework.routers import DefaultRouter\nfrom rest_framework.viewsets import ModelViewSet\nfrom .models import Book\nfrom .serializers import BookSerializer\n\nclass BookViewSet(ModelViewSet):\n    queryset = Book.objects.all()\n    serializer_class = BookSerializer\n\nrouter = DefaultRouter()\nrouter.register("books", BookViewSet)\n\n# config/urls.py\n# path("api/", include(router.urls))\n# GET    /api/books/\n# POST   /api/books/\n# GET    /api/books/1/\n# PUT    /api/books/1/\n# DELETE /api/books/1/`,
    notes: [
      { line: 'ModelViewSet', en: 'List, create, retrieve, update, destroy — the API twin of generic HTML views.', fa: 'list، create، retrieve، update، destroy — همزاد APIِ viewهای HTML جنریک.' },
    ],
  },
  {
    kind: 'try',
    en: { title: 'Hit the Browsable API', kicker: '🧪 Try it', lede: 'Open /api/books/ in the browser. DRF gives you a human HTML wrapper around JSON — great for learning.' },
    fa: { title: 'Browsable API را بزنید', kicker: '🧪 امتحان کنید', lede: '/api/books/ را در مرورگر باز کنید. DRF یک پوشش HTML انسانی روی JSON می‌دهد — عالی برای یادگیری.' },
    steps: [
      { en: 'GET /api/books/ — JSON list of books.', fa: 'GET /api/books/ — فهرست JSON کتاب‌ها.' },
      { en: 'POST a new book from the browsable form.', fa: 'از فرم browsable یک کتاب POST کنید.' },
      { en: 'GET /api/books/1/ — one object.', fa: 'GET /api/books/1/ — یک شیء.' },
      { en: 'Optional: curl -H "Accept: application/json" http://127.0.0.1:8000/api/books/', fa: 'اختیاری: curl با هدر Accept: application/json' },
    ],
  },
  {
    kind: 'debug',
    en: { title: '403 on POST', kicker: '🐛 Debug this', lede: 'Session-auth POSTs from another origin, or missing CSRF, or default permissions blocking anonymous writes.' },
    fa: { title: '۴۰۳ روی POST', kicker: '🐛 این را دیباگ کنید', lede: 'POST با session از origin دیگر، یا CSRF جاافتاده، یا permission پیش‌فرض که نوشتن ناشناس را می‌بندد.' },
    debugEn: 'GET works. POST from fetch() fails.',
    debugFa: 'GET کار می‌کند. POST از fetch() شکست می‌خورد.',
    codeLang: 'python',
    code: `# settings.py — learning only, not production:\nREST_FRAMEWORK = {\n    "DEFAULT_PERMISSION_CLASSES": [\n        "rest_framework.permissions.AllowAny",\n    ]\n}`,
    bugEn: 'For class, AllowAny lets you see JSON CRUD. Later lock writes with IsAuthenticated. Production APIs need auth on purpose.',
    bugFa: 'برای کلاس AllowAny اجازه می‌دهد CRUDِ JSON را ببینید. بعداً نوشتن را با IsAuthenticated قفل کنید. API تولیدی عمداً auth می‌خواهد.',
  },
  {
    kind: 'challenge',
    en: { title: 'Challenge: Read-only for Guests', kicker: '🎯 Your turn', lede: 'Anyone may GET books. Only authenticated users may POST/PUT/DELETE.' },
    fa: { title: 'چالش: مهمان فقط بخواند', kicker: '🎯 نوبت شما', lede: 'همه GET کتاب. فقط کاربر واردشده POST/PUT/DELETE.' },
    challenge: {
      promptEn: 'Set permission_classes on BookViewSet to IsAuthenticatedOrReadOnly.',
      promptFa: 'permission_classes روی BookViewSet را IsAuthenticatedOrReadOnly بگذارید.',
      hintEn: 'from rest_framework.permissions import IsAuthenticatedOrReadOnly',
      hintFa: 'from rest_framework.permissions import IsAuthenticatedOrReadOnly',
      solution: `from rest_framework.permissions import IsAuthenticatedOrReadOnly\n\nclass BookViewSet(ModelViewSet):\n    queryset = Book.objects.all()\n    serializer_class = BookSerializer\n    permission_classes = [IsAuthenticatedOrReadOnly]`,
    },
  },
  {
    kind: 'checkpoint',
    moduleId: 11,
    en: { title: 'Module 11 Checkpoint', kicker: '✅ Same Book, JSON door', lede: 'HTML views and API views can share one model. That is the payoff of putting data in the ORM.' },
    fa: { title: 'ایست بازرسی پردهٔ ۱۱', kicker: '✅ همان Book، درِ JSON', lede: 'viewهای HTML و API می‌توانند یک مدل را شریک شوند. فایدهٔ گذاشتن داده در ORM همین است.' },
    recap: [
      { en: 'APIs return JSON; templates return HTML.', fa: 'API، JSON برمی‌گرداند؛ template، HTML.' },
      { en: 'Serializers validate and shape data.', fa: 'Serializer داده را اعتبارسنجی و شکل می‌دهد.' },
      { en: 'ViewSets + routers implement HTTP CRUD.', fa: 'ViewSet و router، CRUDِ HTTP را پیاده می‌کنند.' },
    ],
  },
]

export const slides = (startId) => moduleSlides(LESSONS, startId, 'XI', 'libAct11Name')
