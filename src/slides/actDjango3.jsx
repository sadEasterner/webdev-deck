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

export function DjangoSlide21() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const rows = [
    ['GET', 'SELECT'],
    ['POST', 'INSERT'],
    ['PUT/PATCH', 'UPDATE'],
    ['DELETE', 'DELETE'],
  ]
  return (
    <Shell
      title={fa ? 'فعل‌های REST = CRUD در SQL' : 'REST Verbs = SQL CRUD'}
      kicker={fa ? 'پردهٔ XVII · REST با دست' : 'Act XVII · REST by hand'}
      lede={fa ? 'همان چهار کار جدول — روی HTTP.' : 'The same four table operations — over HTTP.'}
    >
      <div className="dj-grid">
        {rows.map(([h, s]) => (
          <div key={h}><code>{h}</code><strong>{s}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function DjangoSlide22() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'طراحی URL' : 'URL Design'}
      kicker={fa ? 'مجموعه و عضو' : 'Collection and member'}
      lede={fa ? 'فهرست و ایجاد روی مجموعه؛ خواندن و تغییر روی یک عضو.' : 'List and create on the collection; read and change on one member.'}
    >
      <div className="dj-files">
        <div><span>GET</span><strong>/api/students/</strong><small>{fa ? 'فهرست' : 'list'}</small></div>
        <div><span>POST</span><strong>/api/students/</strong><small>{fa ? 'ایجاد' : 'create'}</small></div>
        <div><span>GET</span><strong>/api/students/1/</strong><small>{fa ? 'جزئیات' : 'detail'}</small></div>
        <div><span>PATCH</span><strong>/api/students/1/</strong><small>{fa ? 'به‌روزرسانی' : 'update'}</small></div>
      </div>
    </Shell>
  )
}

export function DjangoSlide23() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'بدنه در برابر query string' : 'Body vs Query String'}
      kicker={fa ? 'کجا داده بفرستید' : 'Where data goes'}
      lede={fa ? 'فیلترها در query؛ دادهٔ ایجاد/ویرایش در JSON body.' : 'Filters in the query string; create/update data in the JSON body.'}
    >
      <CodeBlock lang="bash" code={`GET /api/students/?city=Tehran\n\nPOST /api/students/\nContent-Type: application/json\n\n{"name":"Sara","city":"Mashhad","score":70}`} />
    </Shell>
  )
}

export function DjangoSlide24() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Model را به dict تبدیل کنید' : 'Serialize a Model to a dict'}
      kicker={fa ? 'قبل از DRF' : 'Before DRF'}
      lede={fa ? 'JSON فقط دادهٔ ساده می‌پذیرد — مدل را دستی به dict تبدیل کنید.' : 'JSON only accepts plain data — convert the model to a dict by hand.'}
    >
      <CodeBlock
        lang="python"
        code={`def student_to_dict(s):\n    return {\n        "id": s.id,\n        "name": s.name,\n        "city": s.city,\n        "score": s.score,\n    }`}
      />
    </Shell>
  )
}

export function DjangoSlide25() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Viewهای CRUD تابعی' : 'Function-Based CRUD Views'}
      kicker={fa ? 'بدون DRF' : 'Without DRF'}
      lede={fa ? 'با JsonResponse و شاخه‌های method یک API ساده بسازید.' : 'Build a simple API with JsonResponse and method branches.'}
    >
      <CodeBlock
        lang="python"
        code={`def students(request):\n    if request.method == 'GET':\n        data = [student_to_dict(s) for s in Student.objects.all()]\n        return JsonResponse(data, safe=False)\n    if request.method == 'POST':\n        body = json.loads(request.body)\n        s = Student.objects.create(**body)\n        return JsonResponse(student_to_dict(s), status=201)`}
      />
    </Shell>
  )
}

export function DjangoSlide26() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const codes = [
    ['400', fa ? 'دادهٔ نامعتبر' : 'bad input'],
    ['404', fa ? 'پیدا نشد' : 'not found'],
    ['500', fa ? 'خطای سرور' : 'server error'],
  ]
  return (
    <Shell
      title={fa ? '400 در برابر 404 در برابر 500' : '400 vs 404 vs 500'}
      kicker={fa ? 'معنای خطا' : 'What errors mean'}
      lede={fa ? 'کد درست به React می‌گوید چگونه UI را نشان دهد.' : 'The right code tells React how to show UI.'}
    >
      <div className="dj-grid">
        {codes.map(([c, b]) => (
          <div key={c}><code>{c}</code><strong>{b}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function DjangoSlide27() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'PUT در برابر PATCH' : 'PUT vs PATCH'}
      kicker={fa ? 'جایگزینی و وصله' : 'Replace vs patch'}
      lede={fa ? 'PUT کل منبع را جایگزین می‌کند. PATCH فقط فیلدهای داده‌شده را عوض می‌کند.' : 'PUT replaces the whole resource. PATCH changes only the provided fields.'}
    >
      <CodeBlock
        lang="python"
        code={`# PATCH /api/students/2/\n{"city": "Tabriz"}\n\n# name and score stay the same`}
      />
    </Shell>
  )
}

export function DjangoSlide28() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Queryset در برابر instance' : 'Queryset vs Instance'}
      kicker={fa ? 'چند ردیف یا یکی' : 'Many rows or one'}
      lede={fa ? 'filter یک queryset می‌دهد. get یک شیء یا خطا.' : 'filter returns a queryset. get returns one object or errors.'}
    >
      <CodeBlock
        lang="python"
        code={`qs = Student.objects.filter(city='Tehran')  # 0..n\ns = Student.objects.get(id=1)               # exactly 1`}
      />
    </Shell>
  )
}

export function DjangoSlide29() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'جزئیات یک دانشجو' : 'One Student Detail View'}
      kicker={fa ? 'الگوی member' : 'Member pattern'}
      lede={fa ? 'GET/PATCH/DELETE روی همان URL عضو.' : 'GET/PATCH/DELETE on the same member URL.'}
    >
      <CodeBlock
        lang="python"
        code={`def student_detail(request, pk):\n    try:\n        s = Student.objects.get(pk=pk)\n    except Student.DoesNotExist:\n        return JsonResponse({"detail": "Not found"}, status=404)\n    if request.method == 'GET':\n        return JsonResponse(student_to_dict(s))\n    ...`}
      />
    </Shell>
  )
}

export function DjangoSlide30() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const map = [
    ['Load', 'GET /api/students/'],
    ['Add', 'POST /api/students/'],
    ['Edit city', 'PATCH /api/students/:id/'],
    ['Remove', 'DELETE /api/students/:id/'],
  ]
  const [active, setActive] = useState(0)
  return (
    <Shell
      title={fa ? 'تکلیف: چهار دکمه ← چهار view' : 'Capstone: Four Buttons → Four Views'}
      kicker={fa ? 'پایان پردهٔ XVII' : 'Act XVII finale'}
      lede={fa ? 'دکمه‌های React را به endpointهای Django وصل کنید.' : 'Map React buttons to Django endpoints.'}
      className="django-act--capstone"
    >
      <div className="dj-chips interactive">
        {map.map(([label], i) => (
          <button type="button" key={label} className={active === i ? 'is-active' : ''} onClick={() => setActive(i)}>{label}</button>
        ))}
      </div>
      <div className="dj-preview"><code>{map[active][1]}</code></div>
      <div className="dj-task">{fa ? 'تحویل: جدول دکمه ↔ متد ↔ URL.' : 'Deliver: button ↔ method ↔ URL table.'}</div>
    </Shell>
  )
}
