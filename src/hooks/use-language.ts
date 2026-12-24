import { createContext, useContext } from 'react'

/** The menu lists these. A new one also needs its copy, which `t` takes for each language. */
export const LANGUAGES = [
  { value: 'th', name: 'ภาษาไทย' },
  { value: 'en', name: 'English' },
] as const

export type Language = (typeof LANGUAGES)[number]['value']

const STORAGE_KEY = 'veil-landing-language'

// A saved choice wins; otherwise follow the browser's language list, else English.
export function readLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'th' || saved === 'en') return saved
  } catch {
    // Storage blocked: fall through to detection.
  }
  const preferred = typeof navigator === 'undefined' ? [] : [...(navigator.languages ?? []), navigator.language]
  for (const tag of preferred) {
    const primary = tag?.toLowerCase().split('-')[0]
    if (primary === 'th' || primary === 'en') return primary
  }
  return typeof navigator === 'undefined' ? 'th' : 'en'
}

export function saveLanguage(language: Language) {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // Language selection still works for the current session.
  }
}

export const LanguageContext = createContext<{ language: Language; setLanguage: (language: Language) => void }>({
  language: 'th',
  setLanguage: () => {},
})

export function useLanguage() {
  const { language, setLanguage } = useContext(LanguageContext)
  return { language, setLanguage, t: <T, U>(th: T, en: U): T | U => (language === 'th' ? th : en) }
}
