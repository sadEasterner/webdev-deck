import { useLang } from '../i18n'

export const REACT_CATEGORIES = [
  { start: 1, title: ['Foundations & components', 'مبانی و کامپوننت‌ها'], body: ['Vite, React, JSX, functions, props, state, events, and rules.', 'Vite، React، JSX، تابع، props، state، رویداد و قواعد.'] },
  { start: 11, title: ['Rendering, lists & forms', 'رندر، فهرست و فرم'], body: ['map, keys, conditions, empty UI, controlled inputs, submission, and validation.', 'map، key، شرط، حالت خالی، ورودی کنترل‌شده، ارسال و اعتبارسنجی.'] },
  { start: 21, title: ['State, data flow & Hooks', 'state، جریان داده و Hook'], body: ['Shared state, callbacks, children, immutable updates, Hook families, and component identity.', 'state مشترک، callback، children، تغییرناپذیری، دسته‌های Hook و هویت کامپوننت.'] },
  { start: 31, title: ['Effects & async data', 'Effect و دادهٔ ناهمگام'], body: ['Render versus commit, dependencies, cleanup, Strict Mode, requests, errors, and races.', 'رندر و commit، وابستگی، cleanup، Strict Mode، درخواست، خطا و رقابت پاسخ‌ها.'] },
  { start: 41, title: ['App structure & ecosystem', 'ساختار اپ و اکوسیستم'], body: ['Files, CSS, routing, Context, custom Hooks, APIs, accessibility, testing, and next steps.', 'فایل، CSS، مسیریابی، Context، Hook سفارشی، API، دسترس‌پذیری، تست و گام‌های بعد.'] },
]

export default function ReactCategory({ topic }) {
  const { lang } = useLang()
  const index = Math.min(4, Math.floor((topic - 1) / 10))
  const fa = lang === 'fa'
  const category = REACT_CATEGORIES[index]
  const first = typeof window !== 'undefined' && window.location.pathname === '/webdev' ? 91 : 139
  return <details className="rx-category interactive">
    <summary><span>{String(index + 1).padStart(2, '0')} · {category.title[fa ? 1 : 0]}</span><small>{fa ? 'نقشهٔ مفاهیم' : 'Concept map'}</small></summary>
    <nav aria-label={fa ? 'دسته‌های React' : 'React categories'}>
      {REACT_CATEGORIES.map((item, i) => <a key={item.start} href={`#/${first + item.start - 1}`} aria-current={i === index ? 'location' : undefined}>
        <strong>{String(i + 1).padStart(2, '0')} · {item.title[fa ? 1 : 0]}</strong>
        <small>{item.body[fa ? 1 : 0]}</small>
      </a>)}
    </nav>
  </details>
}
