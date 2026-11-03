// Hardcoded per-deck passkeys. Change these values to set your own keys.
const KEYS = {
  webdev: 'webdev2025',
  cs50web: 'cs50web2025',
  cs50final: 'cs50final2026',
  prosql: 'prosql2026',
  'django-library': 'django2026',
}

const STORAGE_PREFIX = 'webdev-deck-unlock:'

export function checkPasskey(deckId, candidate) {
  return candidate === KEYS[deckId]
}

export function isUnlocked(deckId) {
  try {
    return sessionStorage.getItem(STORAGE_PREFIX + deckId) === '1'
  } catch {
    return false
  }
}

export function setUnlocked(deckId) {
  try {
    sessionStorage.setItem(STORAGE_PREFIX + deckId, '1')
  } catch {
    /* ignore */
  }
}
