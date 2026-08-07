import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const PALETTE_KEY = 'webdev-deck-palette'
const MODE_KEY = 'webdev-deck-mode'
const FONT_KEY = 'webdev-deck-font'

export const FONTS = [
  { id: 'editorial', label: 'Editorial', sample: 'Ag' },
  { id: 'modern', label: 'Modern Sans', sample: 'Ag' },
  { id: 'rounded', label: 'Rounded', sample: 'Ag' },
  { id: 'classic', label: 'Classic Serif', sample: 'Ag' },
  { id: 'mono', label: 'Monospace', sample: 'Ag' },
]

export const PALETTES = [
  {
    id: 'editorial',
    label: 'Editorial',
    // Preview swatches (dark accent)
    swatch: '#E8B98A',
  },
  {
    id: 'apple',
    label: 'Apple',
    swatch: '#0A84FF',
  },
  {
    id: 'spotify',
    label: 'Spotify',
    swatch: '#1DB954',
  },
  {
    id: 'airbnb',
    label: 'Airbnb',
    swatch: '#FF5A5F',
  },
  {
    id: 'aurora',
    label: 'Aurora',
    swatch: '#7C74FF',
  },
]

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [palette, setPaletteState] = useState(() => {
    try {
      const s = localStorage.getItem(PALETTE_KEY)
      return PALETTES.some((p) => p.id === s) ? s : 'editorial'
    } catch {
      return 'editorial'
    }
  })
  const [mode, setModeState] = useState(() => {
    try {
      const s = localStorage.getItem(MODE_KEY)
      return s === 'light' || s === 'dark' ? s : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [font, setFontState] = useState(() => {
    try {
      const saved = localStorage.getItem(FONT_KEY)
      return FONTS.some((item) => item.id === saved) ? saved : 'editorial'
    } catch {
      return 'editorial'
    }
  })

  const setPalette = useCallback((id) => {
    setPaletteState(id)
    try {
      localStorage.setItem(PALETTE_KEY, id)
    } catch {
      /* ignore */
    }
  }, [])

  const setMode = useCallback((m) => {
    setModeState(m)
    try {
      localStorage.setItem(MODE_KEY, m)
    } catch {
      /* ignore */
    }
  }, [])

  const toggleMode = useCallback(() => {
    setMode(mode === 'dark' ? 'light' : 'dark')
  }, [mode, setMode])

  const setFont = useCallback((id) => {
    setFontState(id)
    try {
      localStorage.setItem(FONT_KEY, id)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.dataset.palette = palette
    root.dataset.mode = mode
    root.dataset.font = font
  }, [palette, mode, font])

  const value = useMemo(
    () => ({ palette, setPalette, mode, setMode, toggleMode, font, setFont }),
    [palette, setPalette, mode, setMode, toggleMode, font, setFont]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
