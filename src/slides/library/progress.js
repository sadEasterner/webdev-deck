const STORAGE_KEY = 'webdev-deck-django-library-progress'
export const PROGRESS_EVENT = 'lib-progress'

export const LIB_MODULES = [
  { id: 0, en: 'Before Django', fa: 'پیش از Django' },
  { id: 1, en: 'What is Django?', fa: 'Django چیست؟' },
  { id: 2, en: 'URLs & Views', fa: 'URL و View' },
  { id: 3, en: 'Templates', fa: 'Templateها' },
  { id: 4, en: 'Models', fa: 'Modelها' },
  { id: 5, en: 'Django Admin', fa: 'Admin جنگو' },
  { id: 6, en: 'CRUD', fa: 'CRUD' },
  { id: 7, en: 'Relationships', fa: 'روابط' },
  { id: 8, en: 'Forms', fa: 'فرم‌ها' },
  { id: 9, en: 'Authentication', fa: 'احراز هویت' },
  { id: 10, en: 'Class-Based Views', fa: 'Viewهای مبتنی بر کلاس' },
  { id: 11, en: 'REST API', fa: 'REST API' },
  { id: 12, en: 'Final Project', fa: 'پروژهٔ نهایی' },
]

export function getCompletedModules() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((n) => Number.isInteger(n)) : []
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
