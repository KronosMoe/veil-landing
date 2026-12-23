import { useReducedMotion as useSystemReducedMotion } from 'framer-motion'
import { useLanguage } from '@/hooks/use-language'

export function useReducedMotion() {
  return Boolean(useSystemReducedMotion())
}

// Landing has no fullscreen app shell. Radix uses its default body portal.
export function useFullscreenPortalContainer() {
  return undefined
}

export const useT: (namespace: 'ui') => {
  select: string
  search: string
  searchIn: (label: string) => string
  noMatches: string
  noOptions: string
} = () => {
  const { t } = useLanguage()
  return {
    select: t('เลือก', 'Select'),
    search: t('ค้นหา', 'Search'),
    searchIn: (label: string) => t(`ค้นหาใน${label}`, `Search in ${label}`),
    noMatches: t('ไม่พบผลลัพธ์', 'No matches'),
    noOptions: t('ไม่มีตัวเลือก', 'No options'),
  }
}
