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

export function DjangoSlide1() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const reasons = fa
    ? [['اسرار', 'کلیدها در سرور می‌مانند'], ['داده', 'پایگاه‌داده منبع حقیقت است'], ['هویت', 'login و permission']]
    : [['secrets', 'keys stay on the server'], ['data', 'the database is the source of truth'], ['identity', 'login and permissions']]
  const [active, setActive] = useState(0)
  return (
    <Shell
      title={fa ? 'چرا بک‌اند؟' : 'Why a Backend?'}
      kicker={fa ? 'پردهٔ XV · پروژه، درخواست، JSON' : 'Act XV · projects, requests, JSON'}
      lede={fa ? 'React نمی‌تواند به‌تنهایی داده را امن نگه دارد یا قوانین سرور را اجرا کند.' : 'React alone cannot keep secrets safe or enforce server rules.'}
    >
      <div className="dj-cards interactive">
        {reasons.map(([t, b], i) => (
          <button type="button" key={t} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>
            <strong>{t}</strong><small>{b}</small>
          </button>
        ))}
      </div>
      <CodeBlock lang="python" code={`# Django owns the database and auth\n# React asks over HTTP and renders the answer`} />
    </Shell>
  )
}

export function DjangoSlide2() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'پروژه در برابر اپ' : 'Project vs App'}
      kicker={fa ? 'ساختار Django' : 'Django structure'}
      lede={fa ? 'پروژه تنظیمات را نگه می‌دارد. اپ یک دامنهٔ کاری است — مثل students.' : 'The project holds settings. An app is one domain — like students.'}
    >
      <div className="dj-files">
        {['config/', 'config/settings.py', 'config/urls.py', 'students/', 'students/models.py', 'students/views.py'].map((f) => (
          <div key={f}><span>PY</span><strong>{f}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function DjangoSlide3() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'manage.py و runserver' : 'manage.py and runserver'}
      kicker={fa ? 'ابزار روزمره' : 'Daily tools'}
      lede={fa ? 'با manage.py سرور توسعه را روشن و دستورهای پروژه را اجرا می‌کنید.' : 'manage.py starts the dev server and runs project commands.'}
    >
      <CodeBlock lang="bash" code={`python manage.py runserver\npython manage.py migrate\npython manage.py createsuperuser`} />
      <p className="dj-note">{fa ? 'runserver فقط برای توسعه است.' : 'runserver is for development only.'}</p>
    </Shell>
  )
}

export function DjangoSlide4() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [step, setStep] = useState(0)
  const steps = ['HTTP request', 'urls.py', 'view', 'JSON response']
  return (
    <Shell
      title={fa ? 'درخواست ← URL ← view ← پاسخ' : 'Request → URL → View → Response'}
      kicker={fa ? 'مسیر یک درخواست' : 'Path of a request'}
      lede={fa ? 'هر درخواست HTTP از مسیریابی به یک تابع view می‌رسد.' : 'Every HTTP request is routed to a view function.'}
    >
      <div className="dj-pipeline interactive">
        {steps.map((s, i) => (
          <button type="button" key={s} className={step === i ? 'is-active' : ''} onClick={() => setStep(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span><strong>{s}</strong>
          </button>
        ))}
      </div>
      <CodeBlock lang="python" code={`# urls.py\npath("api/hello/", views.hello)\n\n# views.py\ndef hello(request):\n    return JsonResponse({"ok": True})`} />
    </Shell>
  )
}

export function DjangoSlide5() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'متد و کد وضعیت HTTP' : 'HTTP Methods and Status Codes'}
      kicker={fa ? 'زبان مشترک' : 'Shared language'}
      lede={fa ? 'متد می‌گوید چه کاری؛ کد وضعیت نتیجه را گزارش می‌کند.' : 'The method says what to do; the status code reports the result.'}
    >
      <div className="dj-grid">
        {[['GET', '200'], ['POST', '201'], ['PATCH', '200'], ['DELETE', '204'], ['—', '400'], ['—', '404']].map(([m, c]) => (
          <div key={m + c}><code>{m}</code><strong>{c}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function DjangoSlide6() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'JSON بدون template' : 'JSON Without Templates'}
      kicker={fa ? 'API، نه HTML' : 'API, not HTML'}
      lede={fa ? 'برای React، view باید JSON برگرداند نه صفحهٔ HTML.' : 'For React, a view should return JSON — not an HTML page.'}
    >
      <CodeBlock
        lang="python"
        code={`from django.http import JsonResponse\n\ndef student_list(request):\n    data = [\n        {"id": 1, "name": "Ada", "city": "Tehran"},\n    ]\n    return JsonResponse(data, safe=False)`}
      />
    </Shell>
  )
}

export function DjangoSlide7() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'اپ‌ها روی HTTP حرف می‌زنند' : 'Apps Talk Over HTTP'}
      kicker={fa ? 'React ↔ Django' : 'React ↔ Django'}
      lede={fa ? 'مرورگر به آدرس API درخواست می‌زند و JSON می‌گیرد.' : 'The browser requests an API URL and receives JSON.'}
    >
      <div className="dj-pipeline">
        <div className="is-active"><strong>React</strong><small>fetch</small></div>
        <div><strong>HTTP</strong><small>JSON</small></div>
        <div className="is-active"><strong>Django</strong><small>view</small></div>
      </div>
      <CodeBlock lang="jsx" code={`const res = await fetch('http://localhost:8000/api/students/');\nconst students = await res.json();`} />
    </Shell>
  )
}

export function DjangoSlide8() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'مسئولیت React و Django' : 'React vs Django Jobs'}
      kicker={fa ? 'مرز روشن' : 'Clear boundary'}
      lede={fa ? 'هر طرف یک شغل دارد. منطق حساس را در سرور نگه دارید.' : 'Each side has a job. Keep sensitive logic on the server.'}
    >
      <div className="dj-split">
        <div><h3>React</h3><p>{fa ? 'UI، state، نمایش خطا' : 'UI, state, showing errors'}</p></div>
        <div><h3>Django</h3><p>{fa ? 'DB، اعتبارسنجی، auth' : 'DB, validation, auth'}</p></div>
      </div>
    </Shell>
  )
}

export function DjangoSlide9() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'WSGI مفهومی' : 'WSGI Conceptual'}
      kicker={fa ? 'پل وب سرور و Django' : 'Bridge from web server to Django'}
      lede={fa ? 'WSGI قرارداد اجرای اپ پایتون پشت یک وب‌سرور است.' : 'WSGI is the contract for running a Python app behind a web server.'}
    >
      <div className="dj-pipeline">
        <div><strong>Client</strong></div>
        <div><strong>Web server</strong></div>
        <div className="is-active"><strong>WSGI</strong></div>
        <div><strong>Django</strong></div>
      </div>
      <p className="dj-note">{fa ? 'بعداً Gunicorn این نقش را در production پر می‌کند — اینجا فقط مفهوم.' : 'Later Gunicorn fills this role in production — concept only here.'}</p>
    </Shell>
  )
}

export function DjangoSlide10() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'تکلیف: hello students JSON' : 'Capstone: Hello Students JSON'}
      kicker={fa ? 'پایان پردهٔ XV' : 'Act XV finale'}
      lede={fa ? 'یک view و URL که فهرست JSON دانشجویان را برمی‌گرداند طراحی کنید.' : 'Design a view and URL that return a JSON list of students.'}
      className="django-act--capstone"
    >
      <CodeBlock
        lang="python"
        code={`# GET /api/students/\n[\n  {"id": 1, "name": "Ada", "city": "Tehran", "score": 92}\n]`}
      />
      <div className="dj-task">{fa ? 'تحویل: path + JsonResponse + نمونهٔ payload.' : 'Deliver: path + JsonResponse + sample payload.'}</div>
    </Shell>
  )
}
