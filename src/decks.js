import { slides as webdevSlides } from './slides/index.js'
import { slides as cs50Slides } from './slides/cs50.js'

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
  },
]

export function getDeckByPath(pathname) {
  return DECKS.find((d) => pathname === d.path || pathname.startsWith(d.path + '#')) || null
}
