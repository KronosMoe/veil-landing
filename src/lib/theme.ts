import { transitionTheme } from './theme-transition.ts'

export type Theme = 'light' | 'dark'

export const THEME_STORAGE_KEY = 'veil-theme'

const listeners = new Set<() => void>()

function prefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : null
  } catch {
    // Private mode or blocked storage — fall back to the system preference.
    return null
  }
}

/** The theme the document is actually showing right now. */
export function getTheme(): Theme {
  if (typeof document === 'undefined') return 'dark'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

/** Resolve the theme to boot with: explicit choice first, then the OS. */
export function resolveInitialTheme(): Theme {
  const stored = readStoredTheme()
  if (stored) return stored
  return prefersDark() ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
}

function notifyTheme() {
  listeners.forEach((listener) => listener())
}

export function setTheme(theme: Theme) {
  transitionTheme(theme === 'dark', false, notifyTheme)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Persisting is best-effort; the toggle still works for this visit.
  }
}

export function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

// The view transition may apply asynchronously. Notify all recordings and the
// shader together once the new class is on the document.
let system: MediaQueryList | undefined
function onSystemChange() {
  if (system && !readStoredTheme()) transitionTheme(system.matches, false, notifyTheme)
}

export function subscribeToTheme(listener: () => void) {
  if (!system) {
    system = window.matchMedia('(prefers-color-scheme: dark)')
    system.addEventListener('change', onSystemChange)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (!listeners.size) {
      system?.removeEventListener('change', onSystemChange)
      system = undefined
    }
  }
}
