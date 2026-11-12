import { slides as webdevSlides } from './slides/index.js'
import { slides as cs50Slides } from './slides/cs50.js'
import { slides as djangoLibrarySlides } from './slides/library/index.js'
import { slides as cs50FinalSlides } from './slides/actCs50Final.jsx'
import { slides as proSqlSlides } from './slides/actProSql.jsx'

export const DECKS = [
  {
    id: 'webdev',
    path: '/webdev',
    titleKey: 'webdevDeckTitle',
    blurbKey: 'webdevDeckBlurb',
    actCountKey: 'webdevDeckMeta',
    slides: webdevSlides,
    accentColor: '#e8b98a',
  },
  {
    id: 'cs50web',
    path: '/cs50web',
    titleKey: 'cs50DeckTitle',
    blurbKey: 'cs50DeckBlurb',
    actCountKey: 'cs50DeckMeta',
    slides: cs50Slides,
    accentColor: '#a0c4ff',
    groupStyle: 'session',
  },
  {
    id: 'cs50final',
    path: '/cs50final',
    titleKey: 'cs50FinalDeckTitle',
    blurbKey: 'cs50FinalDeckBlurb',
    actCountKey: 'cs50FinalDeckMeta',
    slides: cs50FinalSlides,
    accentColor: '#f2a65a',
  },
  {
    id: 'prosql',
    path: '/prosql',
    titleKey: 'proSqlDeckTitle',
    blurbKey: 'proSqlDeckBlurb',
    actCountKey: 'proSqlDeckMeta',
    slides: proSqlSlides,
    accentColor: '#7eb6d9',
  },
  {
    id: 'django-library',
    path: '/django',
    titleKey: 'djangoDeckTitle',
    blurbKey: 'djangoDeckBlurb',
    actCountKey: 'djangoDeckMeta',
    slides: djangoLibrarySlides,
    accentColor: '#79c6a2',
    showModuleProgress: true,
  },
]

export function getDeckByPath(pathname) {
  return DECKS.find((d) => pathname === d.path || pathname.startsWith(d.path + '#')) || null
}
