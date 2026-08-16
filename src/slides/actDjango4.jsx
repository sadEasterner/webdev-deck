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

export function DjangoSlide31() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'چرا DRF؟' : 'Why DRF?'}
      kicker={fa ? 'پردهٔ XVIII · Serializers و ViewSets' : 'Act XVIII · serializers and viewsets'}
      lede={fa ? 'Django REST Framework سریالایز، اعتبارسنجی و routing را استاندارد می‌کند.' : 'Django REST Framework standardizes serializers, validation, and routing.'}
    >
      <div className="dj-cards">
        {(fa
          ? [['کمتر boilerplate', 'CRUD تکراری حذف می‌شود'], ['اعتبارسنجی', 'ورودی نامعتبر → 400'], ['ابزار آموزشی', 'Browsable API']]
          : [['less boilerplate', 'drop repetitive CRUD'], ['validation', 'bad input → 400'], ['teaching tool', 'Browsable API']]
        ).map(([t, b]) => (
          <div key={t}><strong>{t}</strong><small>{b}</small></div>
        ))}
      </div>
    </Shell>
  )
}

export function DjangoSlide32() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Serializer ورودی و خروجی' : 'Serializers In and Out'}
      kicker={fa ? 'دروازهٔ داده' : 'Data gateway'}
      lede={fa ? 'Serializer JSON را به دادهٔ معتبر و برعکس تبدیل می‌کند.' : 'A serializer turns JSON into validated data and back again.'}
    >
      <div className="dj-pipeline">
        <div><strong>JSON</strong></div>
        <div className="is-active"><strong>Serializer</strong></div>
        <div><strong>Model</strong></div>
      </div>
      <CodeBlock
        lang="python"
        code={`class StudentSerializer(serializers.Serializer):\n    id = serializers.IntegerField(read_only=True)\n    name = serializers.CharField(max_length=100)\n    city = serializers.CharField(max_length=100)\n    score = serializers.IntegerField()`}
      />
    </Shell>
  )
}

export function DjangoSlide33() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'ModelSerializer' : 'ModelSerializer'}
      kicker={fa ? 'از روی مدل بسازید' : 'Build from the model'}
      lede={fa ? 'فیلدها را از مدل بگیرید و تکرار را کم کنید.' : 'Pull fields from the model and cut repetition.'}
    >
      <CodeBlock
        lang="python"
        code={`class StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = ['id', 'name', 'city', 'score']`}
      />
    </Shell>
  )
}

export function DjangoSlide34() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'ViewSet + Router' : 'ViewSet + Router'}
      kicker={fa ? 'یک کلاس، چند URL' : 'One class, many URLs'}
      lede={fa ? 'ViewSet عملیات list/create/retrieve/update/destroy را جمع می‌کند.' : 'A ViewSet bundles list/create/retrieve/update/destroy.'}
    >
      <CodeBlock
        lang="python"
        code={`class StudentViewSet(viewsets.ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n\nrouter = DefaultRouter()\nrouter.register('students', StudentViewSet)\n\nurlpatterns = [path('api/', include(router.urls))]`}
      />
    </Shell>
  )
}

export function DjangoSlide35() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'صفحه‌بندی' : 'Pagination'}
      kicker={fa ? 'نتایج بزرگ را تکه کنید' : 'Chunk large results'}
      lede={fa ? 'به‌جای هزار ردیف، صفحه به صفحه برگردانید.' : 'Return pages instead of thousands of rows.'}
    >
      <CodeBlock
        lang="python"
        code={`# settings.py\nREST_FRAMEWORK = {\n    'DEFAULT_PAGINATION_CLASS':\n        'rest_framework.pagination.PageNumberPagination',\n    'PAGE_SIZE': 10,\n}`}
      />
    </Shell>
  )
}

export function DjangoSlide36() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'فیلتر و جست‌وجو' : 'Filtering and Search'}
      kicker={fa ? 'query params' : 'query params'}
      lede={fa ? 'شهر یا نام را از URL بخوانید و queryset را محدود کنید.' : 'Read city or name from the URL and narrow the queryset.'}
    >
      <CodeBlock
        lang="python"
        code={`class StudentViewSet(viewsets.ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n    filterset_fields = ['city']\n    search_fields = ['name']\n\n# GET /api/students/?city=Tehran&search=Ada`}
      />
    </Shell>
  )
}

export function DjangoSlide37() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Browsable API' : 'Browsable API'}
      kicker={fa ? 'ابزار آموزشی' : 'Teaching tool'}
      lede={fa ? 'در مرورگر endpointها را ببینید و POST آزمایشی بزنید.' : 'Browse endpoints in the browser and try a POST.'}
    >
      <div className="dj-preview">
        <strong>/api/students/</strong>
        <small>{fa ? 'HTML کمکی DRF برای انسان‌ها' : 'DRF helper HTML for humans'}</small>
      </div>
    </Shell>
  )
}

export function DjangoSlide38() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'CORS در توسعه' : 'CORS in Development'}
      kicker={fa ? 'localhost:5173 → :8000' : 'localhost:5173 → :8000'}
      lede={fa ? 'Vite و Django پورت متفاوت دارند؛ مرورگر cross-origin را محدود می‌کند.' : 'Vite and Django use different ports; the browser blocks cross-origin by default.'}
    >
      <CodeBlock
        lang="python"
        code={`# settings.py (dev)\nINSTALLED_APPS += ['corsheaders']\nMIDDLEWARE = ['corsheaders.middleware.CorsMiddleware', ...]\nCORS_ALLOWED_ORIGINS = [\n    'http://localhost:5173',\n]`}
      />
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
      title={fa ? 'تکلیف: یک Router به‌جای viewهای دستی' : 'Capstone: One Router Replaces Hand Views'}
      kicker={fa ? 'پایان پردهٔ XVIII' : 'Act XVIII finale'}
      lede={fa ? 'ViewSet دانشجویان را جایگزین چهار تابع CRUD کنید.' : 'Replace the four CRUD functions with a Student ViewSet.'}
      className="django-act--capstone"
    >
      <CodeBlock
        lang="python"
        code={`router.register('students', StudentViewSet)\n# GET/POST   /api/students/\n# GET/PATCH/DELETE /api/students/{id}/`}
      />
      <div className="dj-task">{fa ? 'تحویل: ModelSerializer + ModelViewSet + register.' : 'Deliver: ModelSerializer + ModelViewSet + register.'}</div>
    </Shell>
  )
}
