import { useSyncExternalStore } from 'react'

// Keep in step with the 900px breakpoint in src/global.css, where the header switches to the menu sheet.
const compact = window.matchMedia('(max-width: 56.25rem)')

function subscribe(listener: () => void) {
  compact.addEventListener('change', listener)
  return () => compact.removeEventListener('change', listener)
}

export function useCompactNav() {
  return useSyncExternalStore(subscribe, () => compact.matches)
}
