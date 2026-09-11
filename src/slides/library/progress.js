const STORAGE_KEY = 'webdev-deck-django-library-progress'
export const PROGRESS_EVENT = 'lib-progress'

export const LIB_MODULES = [
  { id: 0, en: 'Before Django', fa: 'پیش از جنگو' },
  { id: 1, en: 'What is Django?', fa: 'جنگو چیست؟' },
  { id: 2, en: 'URLs & Views', fa: 'آدرس و ویو' },
  { id: 3, en: 'Templates', fa: 'قالب‌ها' },
  { id: 4, en: 'Models', fa: 'مدل‌ها' },
  { id: 5, en: 'Django Admin', fa: 'پنل مدیریت' },
  { id: 6, en: 'CRUD', fa: 'ایجاد تا حذف' },
  { id: 7, en: 'Relationships', fa: 'رابطهٔ جدول‌ها' },
  { id: 8, en: 'Forms', fa: 'فرم‌ها' },
  { id: 9, en: 'Authentication', fa: 'ورود و هویت' },
  { id: 10, en: 'Final Project', fa: 'پروژهٔ پایانی' },
]

const VALID_IDS = new Set(LIB_MODULES.map((m) => m.id))

export function getCompletedModules() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed)
      ? parsed.filter((n) => Number.isInteger(n) && VALID_IDS.has(n))
      : []
  } catch {
    return []
  }
}

export function isModuleComplete(id) {
  return getCompletedModules().includes(id)
}

export function markModuleComplete(id) {
  const next = Array.from(new Set([...getCompletedModules(), id])).sort((a, b) => a - b)
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT, { detail: next }))
  return next
}

export function getProgressPercent() {
  const done = getCompletedModules().length
  return Math.round((done / LIB_MODULES.length) * 100)
}
