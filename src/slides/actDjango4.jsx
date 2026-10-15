import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'
import { useLang } from '../i18n'

function Shell({ title, kicker, lede, children, className = '' }) {
  return (
    <div className={`slide django-act ${className}`}>
      <p className="kicker">{kicker}</p>
      <h1 className="slide-title">{title}</h1>
      {lede && <p className="lede">{lede}</p>}
      {children}
    </div>
  )
}

function ExampleTabs({ tabs, fa }) {
  const [active, setActive] = useState(0)
  const tab = tabs[active]
  return (
    <div className="dj-example interactive">
      <div className="dj-example__tabs">
        {tabs.map((t, i) => (
          <button
            type="button"
            key={t.label}
            className={active === i ? 'is-active' : ''}
            onClick={() => setActive(i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="dj-example__body">
        {tab.note && <p className="dj-example__note">{fa ? tab.noteFa || tab.note : tab.note}</p>}
        <CodeBlock lang={tab.lang || 'python'} code={tab.code} />
      </div>
    </div>
  )
}

export function DjangoSlide31() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'DRF چیست؟' : 'What Is DRF?'}
      kicker={fa ? 'API با DRF · مقدمه' : 'API with DRF · intro'}
      lede={fa
        ? 'Django REST Framework یک لایه روی Django است که JSON API می‌سازد. به‌جای نوشتن view دستی برای هر عملیات، serializer و ViewSet دارید.'
        : 'Django REST Framework is a layer on Django that builds JSON APIs. Instead of hand-writing every view, you get serializers and ViewSets.'}
    >
      <div className="dj-cards">
        {(fa
          ? [['Serializer', 'JSON ↔ دادهٔ پایتون'], ['ViewSet', 'list / create / detail در یک کلاس'], ['Router', 'URLها را خودکار می‌سازد']]
          : [['Serializer', 'JSON ↔ Python data'], ['ViewSet', 'list / create / detail in one class'], ['Router', 'builds the URLs for you']]
        ).map(([t, b]) => (
          <div key={t}><strong>{t}</strong><small>{b}</small></div>
        ))}
      </div>
      <CodeBlock
        lang="bash"
        code={`pip install djangorestframework\n\n# settings.py\nINSTALLED_APPS += ["rest_framework"]`}
      />
    </Shell>
  )
}

export function DjangoSlide32() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tabs = [
    {
      label: fa ? '۱ · خروجی (خواندن)' : '1 · Output (read)',
      note: 'Model → Serializer → JSON for the browser',
      noteFa: 'Model ← Serializer ← JSON برای مرورگر',
      code: `# Student in the database:\n# id=1, name="Ada", city="Tehran", score=95\n\nserializer = StudentSerializer(student)\nprint(serializer.data)\n# {\n#   "id": 1,\n#   "name": "Ada",\n#   "city": "Tehran",\n#   "score": 95\n# }`,
    },
    {
      label: fa ? '۲ · ورودی (نوشتن)' : '2 · Input (write)',
      note: 'JSON from the client → validated Python dict',
      noteFa: 'JSON از کلاینت ← دیکشنری معتبر پایتون',
      code: `data = {"name": "Bo", "city": "Shiraz", "score": 88}\n\nserializer = StudentSerializer(data=data)\nserializer.is_valid(raise_exception=True)\nprint(serializer.validated_data)\n# {"name": "Bo", "city": "Shiraz", "score": 88}\n\nstudent = serializer.save()  # creates the row`,
    },
    {
      label: fa ? '۳ · تعریف Serializer' : '3 · Define it',
      note: 'Each field maps to one JSON key',
      noteFa: 'هر فیلد یک کلید JSON می‌شود',
      code: `from rest_framework import serializers\n\nclass StudentSerializer(serializers.Serializer):\n    id = serializers.IntegerField(read_only=True)\n    name = serializers.CharField(max_length=100)\n    city = serializers.CharField(max_length=100)\n    score = serializers.IntegerField(min_value=0, max_value=100)`,
    },
  ]
  return (
    <Shell
      title={fa ? 'Serializer: در و خروجی' : 'Serializers: In and Out'}
      kicker={fa ? 'API با DRF · Serialization' : 'API with DRF · serialization'}
      lede={fa
        ? 'Serializer دو کار دارد: مدل را به JSON تبدیل کند، و JSON ورودی را بررسی و به دادهٔ امن تبدیل کند. مثال را تب‌به‌تب ببینید.'
        : 'A serializer does two jobs: turn a model into JSON, and validate incoming JSON into safe Python data. Click through the examples.'}
    >
      <ExampleTabs tabs={tabs} fa={fa} />
    </Shell>
  )
}

export function DjangoSlide33() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tabs = [
    {
      label: 'ModelSerializer',
      note: 'Fields come from the model — less typing',
      noteFa: 'فیلدها از مدل می‌آیند — کمتر تایپ می‌کنید',
      code: `from rest_framework import serializers\nfrom .models import Student\n\nclass StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = ["id", "name", "city", "score"]\n        # or: fields = "__all__"\n        # or: exclude = ["internal_notes"]`,
    },
    {
      label: fa ? 'مثال create' : 'create example',
      note: 'Same save() API as a plain Serializer',
      noteFa: 'همان APIِ save() مثل Serializer معمولی',
      code: `# POST body from React:\n# { "name": "Sara", "city": "Mashhad", "score": 70 }\n\nserializer = StudentSerializer(data=request.data)\nserializer.is_valid(raise_exception=True)\nstudent = serializer.save()\n# Student.objects.create(...) happened for you\n\nreturn Response(serializer.data, status=201)`,
    },
    {
      label: fa ? 'مثال update' : 'update example',
      note: 'Pass instance= for PATCH/PUT',
      noteFa: 'برای PATCH/PUT مقدار instance بدهید',
      code: `student = Student.objects.get(pk=1)\n\nserializer = StudentSerializer(\n    student,\n    data={"score": 99},\n    partial=True,  # PATCH: only change score\n)\nserializer.is_valid(raise_exception=True)\nserializer.save()\n# student.score is now 99`,
    },
  ]
  return (
    <Shell
      title={fa ? 'ModelSerializer' : 'ModelSerializer'}
      kicker={fa ? 'API با DRF · Serialization' : 'API with DRF · serialization'}
      lede={fa
        ? 'اگر مدل دارید، ModelSerializer فیلدها را از آن می‌سازد. create و update هم آماده است.'
        : 'If you already have a model, ModelSerializer builds the fields from it. create and update come built-in.'}
    >
      <ExampleTabs tabs={tabs} fa={fa} />
    </Shell>
  )
}

export function DjangoSlide34() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tabs = [
    {
      label: 'ViewSet',
      note: 'One class = five actions',
      noteFa: 'یک کلاس = پنج عمل',
      code: `from rest_framework import viewsets\nfrom .models import Student\nfrom .serializers import StudentSerializer\n\nclass StudentViewSet(viewsets.ModelViewSet):\n    queryset = Student.objects.all().order_by("id")\n    serializer_class = StudentSerializer\n\n# ModelViewSet gives you:\n# list, create, retrieve, update, partial_update, destroy`,
    },
    {
      label: 'Router',
      note: 'Registers the URLs automatically',
      noteFa: 'URLها را خودکار ثبت می‌کند',
      code: `# urls.py\nfrom rest_framework.routers import DefaultRouter\nfrom .views import StudentViewSet\n\nrouter = DefaultRouter()\nrouter.register("students", StudentViewSet, basename="student")\n\nurlpatterns = [\n    path("api/", include(router.urls)),\n]`,
    },
    {
      label: fa ? 'URLهای ساخته‌شده' : 'URLs you get',
      lang: 'bash',
      note: 'Try these in the browser or with curl',
      noteFa: 'در مرورگر یا با curl امتحان کنید',
      code: `GET    /api/students/          → list all\nPOST   /api/students/          → create one\nGET    /api/students/3/        → retrieve #3\nPUT    /api/students/3/        → replace #3\nPATCH  /api/students/3/        → update fields\nDELETE /api/students/3/        → delete #3`,
    },
  ]
  return (
    <Shell
      title={fa ? 'ViewSet + Router' : 'ViewSet + Router'}
      kicker={fa ? 'API با DRF · Endpoints' : 'API with DRF · endpoints'}
      lede={fa
        ? 'ViewSet عملیات CRUD را در یک کلاس جمع می‌کند. Router همان کلاس را به URL وصل می‌کند — بدون نوشتن path برای هر متد.'
        : 'A ViewSet packs CRUD into one class. The Router wires that class to URLs — no manual path() for every method.'}
    >
      <ExampleTabs tabs={tabs} fa={fa} />
    </Shell>
  )
}

export function DjangoSlide35() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tabs = [
    {
      label: fa ? 'تنظیمات' : 'Settings',
      note: 'Turn pagination on once for the whole API',
      noteFa: 'صفحه‌بندی را یک‌بار برای کل API روشن کنید',
      code: `# settings.py\nREST_FRAMEWORK = {\n    "DEFAULT_PAGINATION_CLASS":\n        "rest_framework.pagination.PageNumberPagination",\n    "PAGE_SIZE": 10,\n}`,
    },
    {
      label: fa ? 'درخواست' : 'Request',
      lang: 'bash',
      note: 'Client asks for a page with ?page=',
      noteFa: 'کلاینت صفحه را با ?page= می‌خواهد',
      code: `GET /api/students/?page=2\n\n# page 1 → students 1–10\n# page 2 → students 11–20\n# page 3 → students 21–30`,
    },
    {
      label: fa ? 'پاسخ JSON' : 'JSON response',
      lang: 'json',
      note: 'count + next/previous links + results array',
      noteFa: 'تعداد + لینک next/previous + آرایهٔ results',
      code: `{\n  "count": 47,\n  "next": "http://localhost:8000/api/students/?page=3",\n  "previous": "http://localhost:8000/api/students/?page=1",\n  "results": [\n    {"id": 11, "name": "Ada", "city": "Tehran", "score": 95},\n    {"id": 12, "name": "Bo", "city": "Shiraz", "score": 88}\n  ]\n}`,
    },
  ]
  return (
    <Shell
      title={fa ? 'صفحه‌بندی (Pagination)' : 'Pagination'}
      kicker={fa ? 'API با DRF · Endpoints' : 'API with DRF · endpoints'}
      lede={fa
        ? 'به‌جای برگرداندن هزار ردیف، هر بار یک صفحه بفرستید. DRF شکل پاسخ را استاندارد می‌کند.'
        : 'Instead of returning thousands of rows, send one page at a time. DRF standardizes the response shape.'}
    >
      <ExampleTabs tabs={tabs} fa={fa} />
    </Shell>
  )
}

export function DjangoSlide36() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tabs = [
    {
      label: fa ? 'صفحه‌بندی' : 'Pagination',
      note: 'PAGE_SIZE in settings → ?page=2',
      noteFa: 'PAGE_SIZE در settings ← ?page=2',
      code: `# settings.py\nREST_FRAMEWORK = {\n    "DEFAULT_PAGINATION_CLASS":\n        "rest_framework.pagination.PageNumberPagination",\n    "PAGE_SIZE": 10,\n}\n\n# GET /api/students/?page=2\n# {\n#   "count": 47,\n#   "next": "...?page=3",\n#   "previous": "...?page=1",\n#   "results": [ ...10 students... ]\n# }`,
    },
    {
      label: fa ? 'فیلتر و search' : 'Filter & search',
      note: 'filterset_fields + search_fields',
      noteFa: 'filterset_fields + search_fields',
      code: `# pip install django-filter\nclass StudentViewSet(viewsets.ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n    filterset_fields = ["city"]\n    search_fields = ["name"]\n\n# GET /api/students/?city=Tehran\n# GET /api/students/?search=Ada\n# GET /api/students/?city=Tehran&search=Ni&page=1`,
    },
    {
      label: fa ? 'نمونه پاسخ' : 'Sample response',
      lang: 'bash',
      note: 'Exact filter vs text search',
      noteFa: 'فیلتر دقیق در برابر جست‌وجوی متنی',
      code: `GET /api/students/?city=Tehran\n→ only rows where city is exactly "Tehran"\n\nGET /api/students/?search=Ada\n→ rows where name contains "Ada"`,
    },
  ]
  return (
    <Shell
      title={fa ? 'صفحه‌بندی، فیلتر، جست‌وجو' : 'Pagination, Filter, Search'}
      kicker={fa ? 'API با DRF · Endpoints' : 'API with DRF · endpoints'}
      lede={fa
        ? 'سه ابزار رایج روی همان ViewSet: صفحه به صفحه، فیلتر دقیق، و جست‌وجوی متن.'
        : 'Three common tools on the same ViewSet: pages, exact filters, and text search.'}
    >
      <ExampleTabs tabs={tabs} fa={fa} />
    </Shell>
  )
}

export function DjangoSlide37() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Browsable API' : 'Browsable API'}
      kicker={fa ? 'API با DRF · Endpoints' : 'API with DRF · endpoints'}
      lede={fa
        ? 'اگر در مرورگر به /api/students/ بروید، DRF یک صفحهٔ HTML نشان می‌دهد تا بدون Postman هم API را امتحان کنید.'
        : 'Open /api/students/ in the browser and DRF shows an HTML page so you can try the API without Postman.'}
    >
      <div className="dj-preview">
        <strong>/api/students/</strong>
        <small>{fa ? 'لیست JSON + فرم HTML برای POST' : 'JSON list + HTML form for POST'}</small>
      </div>
      <CodeBlock
        lang="bash"
        code={`# Start the server, then visit:\nhttp://127.0.0.1:8000/api/students/\n\n# You can:\n# · see the current list\n# · fill the form and POST a new student\n# · click a row to open /api/students/1/\n\n# Tip: Accept: application/json still returns pure JSON\ncurl -H "Accept: application/json" http://127.0.0.1:8000/api/students/`}
      />
    </Shell>
  )
}

export function DjangoSlide38() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const tabs = [
    {
      label: fa ? 'مشکل' : 'The problem',
      lang: 'bash',
      note: 'Browser blocks cross-origin by default',
      noteFa: 'مرورگر به‌طور پیش‌فرض cross-origin را مسدود می‌کند',
      code: `# React (Vite) runs on :5173\n# Django API runs on :8000\n\n# Browser says:\n# Access to fetch at 'http://localhost:8000/api/students/'\n# from origin 'http://localhost:5173' has been blocked by CORS`,
    },
    {
      label: fa ? 'راه‌حل' : 'The fix',
      note: 'Allow the Vite origin in Django',
      noteFa: 'مبدأ Vite را در Django مجاز کنید',
      code: `# pip install django-cors-headers\n\nINSTALLED_APPS += ["corsheaders"]\nMIDDLEWARE = [\n    "corsheaders.middleware.CorsMiddleware",  # near the top\n    "django.middleware.common.CommonMiddleware",\n    ...\n]\n\nCORS_ALLOWED_ORIGINS = [\n    "http://localhost:5173",\n]`,
    },
  ]
  return (
    <Shell
      title={fa ? 'CORS در توسعه' : 'CORS in Development'}
      kicker={fa ? 'API با DRF · Frontend' : 'API with DRF · frontend'}
      lede={fa
        ? 'وقتی فرانت و بک روی پورت متفاوت هستند، مرورگر بدون هدر CORS اجازهٔ fetch نمی‌دهد.'
        : 'When frontend and backend use different ports, the browser blocks fetch until CORS headers allow it.'}
    >
      <ExampleTabs tabs={tabs} fa={fa} />
    </Shell>
  )
}

export function DjangoSlide39() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'پیش‌نمایش IsAuthenticated' : 'IsAuthenticated Preview'}
      kicker={fa ? 'قفل درگاه' : 'Lock the door'}
      lede={fa ? 'می‌توانید API را فقط برای کاربران واردشده باز کنید.' : 'You can require a logged-in user before the API answers.'}
    >
      <CodeBlock
        lang="python"
        code={`class StudentViewSet(viewsets.ModelViewSet):\n    permission_classes = [IsAuthenticated]\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer`}
      />
    </Shell>
  )
}

export function DjangoSlide40() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'تمرین: Students API کامل' : 'Practice: Full Students API'}
      kicker={fa ? 'API با DRF · تمرین' : 'API with DRF · practice'}
      lede={fa
        ? 'همهٔ قطعات این بخش را کنار هم بگذارید. هدف: یک API که بتوانید با curl یا Browsable API امتحان کنید.'
        : 'Put this section’s pieces together. Goal: an API you can try with curl or the Browsable API.'}
      className="django-act--capstone"
    >
      <CodeBlock
        lang="python"
        code={`# 1) ModelSerializer\nclass StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = ["id", "name", "city", "score"]\n\n# 2) ViewSet + filter + search\nclass StudentViewSet(viewsets.ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n    filterset_fields = ["city"]\n    search_fields = ["name"]\n\n# 3) Router\nrouter = DefaultRouter()\nrouter.register("students", StudentViewSet)\nurlpatterns = [path("api/", include(router.urls))]\n\n# Try:\n# GET  /api/students/?page=1&city=Tehran\n# POST /api/students/  {"name":"Sara","city":"Mashhad","score":70}`}
      />
      <div className="dj-task">
        {fa
          ? 'تحویل: ModelSerializer + ModelViewSet + Router + یک فیلتر و یک search که کار می‌کند.'
          : 'Deliver: ModelSerializer + ModelViewSet + Router + one working filter and one search.'}
      </div>
    </Shell>
  )
}
