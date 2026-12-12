import { createContext, useContext } from 'react'

export type Language = 'th' | 'en'

const STORAGE_KEY = 'veil-landing-language'

export function readLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'th'
  } catch {
    return 'th'
  }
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
