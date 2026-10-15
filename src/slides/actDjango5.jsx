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

export function DjangoSlide41() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [mode, setMode] = useState(0)
  return (
    <Shell
      title={fa ? 'Session در برابر Token' : 'Session Cookie vs Token'}
      kicker={fa ? 'پردهٔ XIX · Auth و کلاینت React' : 'Act XIX · auth and the React client'}
      lede={fa ? 'دو الگوی رایج برای دانستن «این درخواست از کیست؟»' : 'Two common patterns for knowing who sent the request.'}
    >
      <div className="dj-chips interactive">
        <button type="button" className={mode === 0 ? 'is-active' : ''} onClick={() => setMode(0)}>session</button>
        <button type="button" className={mode === 1 ? 'is-active' : ''} onClick={() => setMode(1)}>token</button>
      </div>
      <CodeBlock
        lang="bash"
        code={
          mode === 0
            ? `Cookie: sessionid=...\n# browser sends cookie automatically`
            : `Authorization: Token 9944b09199c62bcf9418\n# React attaches the header`
        }
      />
    </Shell>
  )
}

export function DjangoSlide42() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'چالهٔ CSRF در SPA' : 'SPA CSRF Pitfall'}
      kicker={fa ? 'چرا session سخت‌تر است' : 'Why sessions are trickier'}
      lede={fa ? 'Cookieهای session با CSRF محافظت می‌شوند؛ SPA باید توکن CSRF را هم بفرستد.' : 'Session cookies are CSRF-protected; an SPA must also send a CSRF token.'}
    >
      <CodeBlock
        lang="jsx"
        code={`// session auth needs CSRF for unsafe methods\nfetch('/api/students/', {\n  method: 'POST',\n  credentials: 'include',\n  headers: { 'X-CSRFToken': csrftoken },\n  body: JSON.stringify(payload),\n});`}
      />
      <p className="dj-note">{fa ? 'بسیاری از SPAها برای سادگی Token یا JWT انتخاب می‌کنند.' : 'Many SPAs choose Token or JWT for simplicity.'}</p>
    </Shell>
  )
}

export function DjangoSlide43() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [step, setStep] = useState(0)
  const steps = fa
    ? ['login', 'دریافت token', 'ذخیره', 'Authorization']
    : ['login', 'receive token', 'store it', 'Authorization']
  return (
    <Shell
      title={fa ? 'login ← token ← header' : 'Login → Token → Header'}
      kicker={fa ? 'جریان معمول' : 'Typical flow'}
      lede={fa ? 'بعد از login موفق، هر درخواست API توکن را حمل می‌کند.' : 'After a successful login, every API request carries the token.'}
    >
      <div className="dj-pipeline interactive">
        {steps.map((s, i) => (
          <button type="button" key={s} className={step === i ? 'is-active' : ''} onClick={() => setStep(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span><strong>{s}</strong>
          </button>
        ))}
      </div>
      <CodeBlock
        lang="jsx"
        code={`const res = await fetch(\`\${base}/api/auth/login/\`, {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ username, password }),\n});\nconst { token } = await res.json();\nlocalStorage.setItem('token', token);`}
      />
    </Shell>
  )
}

export function DjangoSlide44() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Permission در Django' : 'Django Permissions'}
      kicker={fa ? 'چه کسی چه کاری می‌تواند' : 'Who can do what'}
      lede={fa ? 'IsAuthenticated فقط ورود را چک می‌کند. permissionهای مدل دقیق‌ترند.' : 'IsAuthenticated only checks login. Model permissions are finer.'}
    >
      <CodeBlock
        lang="python"
        code={`from rest_framework.permissions import (\n    IsAuthenticated,\n    DjangoModelPermissions,\n)\n\npermission_classes = [IsAuthenticated, DjangoModelPermissions]`}
      />
    </Shell>
  )
}

export function DjangoSlide45() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'اسرار را در React نگذارید' : 'Never Put Secrets in React'}
      kicker={fa ? 'هر چیز در bundle دیده می‌شود' : 'Anything in the bundle is visible'}
      lede={fa ? 'کلید مخفی، رمز DB و سرویس‌های خصوصی فقط روی سرور.' : 'Secret keys, DB passwords, and private services stay on the server only.'}
    >
      <div className="dj-split">
        <div className="is-bad"><h3>React</h3><p>VITE_* {fa ? 'عمومی است' : 'is public'}</p></div>
        <div className="is-ok"><h3>Django</h3><p>.env {fa ? 'سرور' : 'server-only'}</p></div>
      </div>
    </Shell>
  )
}

export function DjangoSlide46() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [tab, setTab] = useState(0)
  const examples = [
    {
      label: fa ? '۴۰۱ · بدون auth' : '401 · no auth',
      code: `// GET /api/students/  (not logged in)\n{\n  "detail": "Authentication credentials were not provided."\n}\n\n// React tip:\nif (res.status === 401) navigate("/login");`,
    },
    {
      label: fa ? '۴۰۰ · خطای فیلد' : '400 · field error',
      code: `// POST /api/students/\n// body: { "name": "", "score": 150 }\n{\n  "name": ["This field may not be blank."],\n  "score": ["Ensure this value is less than or equal to 100."]\n}\n\n// React tip: show errors[field][0] under each input`,
    },
    {
      label: fa ? '۴۰۴ · پیدا نشد' : '404 · not found',
      code: `// GET /api/students/999/\n{\n  "detail": "Not found."\n}`,
    },
  ]
  return (
    <Shell
      title={fa ? 'شکل ثابت خطای JSON' : 'Consistent Error JSON'}
      kicker={fa ? 'API با DRF · Endpoints' : 'API with DRF · endpoints'}
      lede={fa
        ? 'DRF خطاها را همیشه به‌صورت JSON برمی‌گرداند. React باید بداند کجا پیام را بخواند. چند نمونهٔ رایج:'
        : 'DRF always returns errors as JSON. React must know where to read the message. Common cases:'}
    >
      <div className="dj-example interactive">
        <div className="dj-example__tabs">
          {examples.map((ex, i) => (
            <button
              type="button"
              key={ex.label}
              className={tab === i ? 'is-active' : ''}
              onClick={() => setTab(i)}
            >
              {ex.label}
            </button>
          ))}
        </div>
        <CodeBlock lang="jsx" code={examples[tab].code} />
      </div>
    </Shell>
  )
}

export function DjangoSlide47() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'fetch با Authorization' : 'fetch with Authorization'}
      kicker={fa ? 'کلاینت React' : 'React client'}
      lede={fa ? 'توکن ذخیره‌شده را روی هر درخواست محافظت‌شده بگذارید.' : 'Attach the stored token on every protected request.'}
    >
      <CodeBlock
        lang="jsx"
        code={`const token = localStorage.getItem('token');\n\nconst res = await fetch(\`\${base}/api/students/\`, {\n  headers: {\n    Authorization: \`Token \${token}\`,\n    'Content-Type': 'application/json',\n  },\n});`}
      />
    </Shell>
  )
}

export function DjangoSlide48() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'VITE_API_URL — یک پایه برای همه' : 'VITE_API_URL — One Base for All'}
      kicker={fa ? 'API با DRF · Frontend' : 'API with DRF · frontend'}
      lede={fa
        ? 'آدرس API را hardcode نکنید. یک متغیر محیطی بگذارید تا در توسعه و تولید فقط همان را عوض کنید.'
        : 'Do not hardcode the API address. Use one env variable so you only change it between development and production.'}
    >
      <CodeBlock
        lang="bash"
        code={`# .env  (Vite project root)\nVITE_API_URL=http://localhost:8000\n\n# production later:\n# VITE_API_URL=https://api.example.com`}
      />
      <CodeBlock
        lang="jsx"
        code={`// src/api.js\nconst base = import.meta.env.VITE_API_URL;\n\nexport async function getStudents() {\n  const res = await fetch(\`\${base}/api/students/\`);\n  if (!res.ok) throw new Error(await res.text());\n  return res.json();\n}\n\n// usage in a component\nconst students = await getStudents();`}
      />
    </Shell>
  )
}

export function DjangoSlide49() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [step, setStep] = useState(0)
  const flow = fa
    ? ['Login', 'Token', 'GET students', 'POST student']
    : ['Login', 'Token', 'GET students', 'POST student']
  return (
    <Shell
      title={fa ? 'از Login تا ایجاد دانشجو' : 'Login Through Create Student'}
      kicker={fa ? 'جریان سرتاسری' : 'End-to-end sequence'}
      lede={fa ? 'کل مسیر را قدم‌به‌قدم دنبال کنید.' : 'Walk the whole path step by step.'}
    >
      <div className="dj-pipeline interactive">
        {flow.map((s, i) => (
          <button type="button" key={s} className={step === i ? 'is-active' : ''} onClick={() => setStep(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span><strong>{s}</strong>
          </button>
        ))}
      </div>
      <CodeBlock
        lang="bash"
        code={
          [
            'POST /api/auth/login/',
            '→ { "token": "..." }',
            'GET /api/students/\nAuthorization: Token ...',
            'POST /api/students/\n{"name":"Sara","city":"Mashhad","score":70}',
          ][step]
        }
      />
    </Shell>
  )
}

export function DjangoSlide50() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const contract = [
    ['POST /api/auth/login/', '{ username, password } → { token }'],
    ['GET /api/students/', 'Authorization → [Student]'],
    ['POST /api/students/', 'Authorization + body → Student'],
    ['PATCH /api/students/:id/', 'partial Student fields'],
    ['DELETE /api/students/:id/', '204 empty'],
  ]
  return (
    <Shell
      title={fa ? 'تکلیف نهایی: قرارداد Students' : 'Final Task: Students Contract'}
      kicker={fa ? 'پایان پردهٔ XIX' : 'Act XIX finale'}
      lede={fa ? 'قرارداد SPA + Django API را بنویسید — بدون deploy.' : 'Write the SPA + Django API contract — no deploy.'}
      className="django-act--capstone"
    >
      <div className="dj-contract">
        {contract.map(([ep, body]) => (
          <div key={ep}><code>{ep}</code><span>{body}</span></div>
        ))}
      </div>
      <div className="dj-task">
        {fa
          ? 'تحویل: جدول endpointها، نمونهٔ JSON، نحوهٔ auth، و اینکه چه چیزی در React و چه چیزی در Django است.'
          : 'Deliver: endpoint table, sample JSON, auth method, and what lives in React vs Django.'}
      </div>
    </Shell>
  )
}
