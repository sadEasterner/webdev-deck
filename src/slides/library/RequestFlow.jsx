import { useState } from 'react'
import DirArrow from '../../components/DirArrow'
import { useLang } from '../../i18n'

const STAGES = [
  { id: 'browser', en: 'Browser', fa: 'مرورگر' },
  { id: 'auth', en: 'Auth gate', fa: 'دروازهٔ ورود', optional: true },
  { id: 'urls', en: 'urls.py', fa: 'urls.py' },
  { id: 'view', en: 'View', fa: 'ویو' },
  { id: 'form', en: 'Form', fa: 'فرم', optional: true },
  { id: 'model', en: 'Model', fa: 'مدل' },
  { id: 'db', en: 'Database', fa: 'پایگاه‌داده' },
  { id: 'template', en: 'Template', fa: 'قالب' },
  { id: 'response', en: 'Response', fa: 'پاسخ' },
]

const DEFAULT_CAPTIONS = {
  browser: {
    en: 'The user types a URL or clicks a link.',
    fa: 'کاربر آدرس را تایپ می‌کند یا روی لینک کلیک می‌کند.',
  },
  auth: {
    en: 'Is this user logged in? Staff or member?',
    fa: 'کاربر وارد شده؟ کارکنان است یا عضو؟',
  },
  urls: {
    en: 'Django matches the path against urlpatterns.',
    fa: 'جنگو مسیر را با urlpatterns جور می‌کند.',
  },
  view: {
    en: 'A Python function (or class) handles the request.',
    fa: 'یک تابع (یا کلاس) پایتون درخواست را مدیریت می‌کند.',
  },
  form: {
    en: 'Clean and validate POST data before the model sees it.',
    fa: 'دادهٔ POST را پیش از رسیدن به مدل تمیز و اعتبارسنجی کنید.',
  },
  model: {
    en: 'The ORM turns Python into SQL.',
    fa: 'ORM کد پایتون را به SQL تبدیل می‌کند.',
  },
  db: {
    en: 'Rows live on disk in tables.',
    fa: 'سطرها روی دیسک در جدول‌ها می‌مانند.',
  },
  template: {
    en: 'Context fills an HTML file.',
    fa: 'زمینه (context) یک فایل HTML را پر می‌کند.',
  },
  response: {
    en: 'HTML (or text/JSON) goes back to the browser.',
    fa: 'HTML (یا متن/JSON) به مرورگر برمی‌گردد.',
  },
}

/**
 * Animated Django request pipeline.
 * @param {string[]} active - stage ids to emphasise
 * @param {object} captions - optional { id: { en, fa } } overrides
 * @param {boolean} animate - show Step button
 * @param {string} method - label on the request (GET /books/1/, POST, …)
 * @param {boolean} showAuth - include auth gate stage
 * @param {boolean} showForm - include form stage between view and model
 * @param {boolean} compact - tighter layout
 */
export default function RequestFlow({
  active = [],
  captions = {},
  animate = true,
  method = 'GET /books/1/',
  showAuth = false,
  showForm = false,
  compact = false,
}) {
  const { lang } = useLang()
  const fa = lang === 'fa'
  const stages = STAGES.filter((s) => {
    if (s.id === 'auth') return showAuth
    if (s.id === 'form') return showForm
    return true
  })
  const [step, setStep] = useState(0)
  const currentId = stages[Math.min(step, stages.length - 1)]?.id
  const captionSrc = captions[currentId] || DEFAULT_CAPTIONS[currentId]
  const caption = captionSrc ? (fa ? captionSrc.fa : captionSrc.en) : ''

  function next() {
    setStep((s) => (s + 1) % stages.length)
  }

  return (
    <div className={`req-flow interactive ${compact ? 'is-compact' : ''}`}>
      <div className="req-flow__method" dir="ltr">
        <span>{method}</span>
      </div>
      <div className="req-flow__track">
        {stages.map((stage, i) => {
          const lit = active.includes(stage.id) || (animate && stage.id === currentId)
          const isCurrent = animate && stage.id === currentId
          return (
            <div key={stage.id} className="req-flow__item">
              <button
                type="button"
                className={`req-flow__node ${lit ? 'is-active' : ''} ${isCurrent ? 'is-current' : ''}`}
                onClick={() => setStep(i)}
              >
                <span className="req-flow__num">{String(i + 1).padStart(2, '0')}</span>
                <strong>{fa ? stage.fa : stage.en}</strong>
              </button>
              {i < stages.length - 1 && (
                <span className="req-flow__arrow" aria-hidden="true">
                  <DirArrow kind="forward" />
                </span>
              )}
            </div>
          )
        })}
      </div>
      {caption && <p className="req-flow__caption">{caption}</p>}
      {animate && (
        <button type="button" className="lib-btn req-flow__step" onClick={next}>
          {fa ? 'قدم بعدی در مسیر درخواست' : 'Step the request'}
        </button>
      )}
    </div>
  )
}
