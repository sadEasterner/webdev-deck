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

export function DjangoSlide11() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Model یعنی جدول SQL' : 'Models Are SQL Tables'}
      kicker={fa ? 'پردهٔ XVI · Model، ORM، Admin' : 'Act XVI · models, ORM, admin'}
      lede={fa ? 'هر مدل یک جدول است — همان ایدهٔ Act IX.' : 'Each model is a table — the same idea as Act IX.'}
    >
      <div className="dj-table">
        <div className="dj-table__label">students</div>
        <div className="dj-table__row is-head"><span>id</span><span>name</span><span>city</span><span>score</span></div>
        <div className="dj-table__row"><span>1</span><span>Ada</span><span>Tehran</span><span>92</span></div>
      </div>
      <CodeBlock lang="python" code={`class Student(models.Model):\n    name = models.CharField(max_length=100)\n    city = models.CharField(max_length=100)\n    score = models.IntegerField()`} />
    </Shell>
  )
}

export function DjangoSlide12() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const fields = [
    ['CharField', fa ? 'متن کوتاه' : 'short text'],
    ['IntegerField', fa ? 'عدد' : 'number'],
    ['BooleanField', fa ? 'درست/غلط' : 'true/false'],
    ['DateTimeField', fa ? 'زمان' : 'timestamp'],
  ]
  return (
    <Shell
      title={fa ? 'Fieldها نوع ستون را می‌گویند' : 'Fields Name Column Types'}
      kicker={fa ? 'انتخاب نوع' : 'Choosing types'}
      lede={fa ? 'نوع فیلد محدودیت پایگاه‌داده و اعتبارسنجی را می‌سازد.' : 'Field types create database constraints and validation.'}
    >
      <div className="dj-grid">
        {fields.map(([n, b]) => (
          <div key={n}><code>{n}</code><strong>{b}</strong></div>
        ))}
      </div>
    </Shell>
  )
}

export function DjangoSlide13() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'id کلید اصلی است' : 'id Is the Primary Key'}
      kicker={fa ? 'شناسهٔ یکتا' : 'Unique identity'}
      lede={fa ? 'Django معمولاً AutoField به‌نام id می‌سازد مگر خودتان تعریف کنید.' : 'Django usually creates an AutoField named id unless you define one.'}
    >
      <CodeBlock lang="python" code={`student = Student.objects.get(id=1)\nprint(student.pk)  # 1`} />
    </Shell>
  )
}

export function DjangoSlide14() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'ForeignKey جدول‌ها را وصل می‌کند' : 'ForeignKey Connects Tables'}
      kicker={fa ? 'مثل SQL' : 'Just like SQL'}
      lede={fa ? 'Enrollment.student به Student اشاره می‌کند — همان FK درس SQL.' : 'Enrollment.student points at Student — the same FK idea from SQL.'}
    >
      <CodeBlock
        lang="python"
        code={`class Enrollment(models.Model):\n    student = models.ForeignKey(\n        Student,\n        on_delete=models.CASCADE,\n        related_name='enrollments',\n    )\n    course = models.CharField(max_length=100)`}
      />
    </Shell>
  )
}

export function DjangoSlide15() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [step, setStep] = useState(0)
  const steps = ['change models.py', 'makemigrations', 'migrate', 'table updated']
  return (
    <Shell
      title={fa ? 'Migration طرح جدول را عوض می‌کند' : 'Migrations Change the Schema'}
      kicker={fa ? 'makemigrations · migrate' : 'makemigrations · migrate'}
      lede={fa ? 'مدل را عوض کنید، فایل migration بسازید، سپس روی DB اعمال کنید.' : 'Change the model, create a migration file, then apply it to the DB.'}
    >
      <div className="dj-pipeline interactive">
        {steps.map((s, i) => (
          <button type="button" key={s} className={step === i ? 'is-active' : ''} onClick={() => setStep(i)}>
            <span>{String(i + 1).padStart(2, '0')}</span><strong>{s}</strong>
          </button>
        ))}
      </div>
      <CodeBlock lang="bash" code={`python manage.py makemigrations\npython manage.py migrate`} />
    </Shell>
  )
}

export function DjangoSlide16() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const [q, setQ] = useState(0)
  const queries = [
    ['all()', 'Student.objects.all()'],
    ['filter()', "Student.objects.filter(city='Tehran')"],
    ['get()', 'Student.objects.get(id=1)'],
  ]
  return (
    <Shell
      title={fa ? 'ORM به‌جای SQL خام' : 'ORM Instead of Raw SQL'}
      kicker={fa ? 'all · filter · get' : 'all · filter · get'}
      lede={fa ? 'با Python از جدول بخوانید؛ Django SQL را می‌سازد.' : 'Read the table in Python; Django builds the SQL.'}
    >
      <div className="dj-chips interactive">
        {queries.map(([label], i) => (
          <button type="button" key={label} className={q === i ? 'is-active' : ''} onClick={() => setQ(i)}>{label}</button>
        ))}
      </div>
      <CodeBlock lang="python" code={queries[q][1]} />
    </Shell>
  )
}

export function DjangoSlide17() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'ایجاد، به‌روزرسانی، حذف' : 'Create, Update, Delete'}
      kicker={fa ? 'نوشتن با ORM' : 'Writing with the ORM'}
      lede={fa ? 'همان INSERT/UPDATE/DELETE از Act IX — با Python.' : 'The same INSERT/UPDATE/DELETE from Act IX — in Python.'}
    >
      <CodeBlock
        lang="python"
        code={`Student.objects.create(name='Sara', city='Mashhad', score=70)\n\ns = Student.objects.get(id=2)\ns.city = 'Tabriz'\ns.save()\n\nStudent.objects.filter(id=4).delete()`}
      />
    </Shell>
  )
}

export function DjangoSlide18() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'Admin برای انسان‌ها' : 'Admin for Humans'}
      kicker={fa ? 'رابط داخلی' : 'Built-in UI'}
      lede={fa ? 'Admin برای تیم شماست؛ API برای React.' : 'Admin is for your team; the API is for React.'}
    >
      <CodeBlock
        lang="python"
        code={`# admin.py\nfrom django.contrib import admin\nfrom .models import Student\n\nadmin.site.register(Student)`}
      />
    </Shell>
  )
}

export function DjangoSlide19() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'اعتبارسنجی روی مدل' : 'Validation on the Model'}
      kicker={fa ? 'قوانین نزدیک داده' : 'Rules near the data'}
      lede={fa ? 'محدودیت‌ها را در مدل بگذارید تا هر مسیر ورودی رعایت کند.' : 'Put constraints on the model so every entry path respects them.'}
    >
      <CodeBlock
        lang="python"
        code={`class Student(models.Model):\n    name = models.CharField(max_length=100)\n    score = models.IntegerField()\n\n    def clean(self):\n        if self.score < 0 or self.score > 100:\n            raise ValidationError('score must be 0–100')`}
      />
    </Shell>
  )
}

export function DjangoSlide20() {
  const { lang } = useLang()
  const fa = lang === 'fa'
  return (
    <Shell
      title={fa ? 'تکلیف: Student + Enrollment' : 'Capstone: Student + Enrollment'}
      kicker={fa ? 'پایان پردهٔ XVI' : 'Act XVI finale'}
      lede={fa ? 'مدل‌هایی مطابق جداول SQL Act IX بکشید.' : 'Sketch models that match the SQL tables from Act IX.'}
      className="django-act--capstone"
    >
      <CodeBlock
        lang="python"
        code={`class Student(models.Model):\n    name = models.CharField(max_length=100)\n    city = models.CharField(max_length=100)\n    score = models.IntegerField()\n\nclass Enrollment(models.Model):\n    student = models.ForeignKey(Student, on_delete=models.CASCADE)\n    course = models.CharField(max_length=100)`}
      />
      <div className="dj-task">{fa ? 'تحویل: دو مدل + FK + نکتهٔ migration.' : 'Deliver: two models + FK + a migration note.'}</div>
    </Shell>
  )
}
