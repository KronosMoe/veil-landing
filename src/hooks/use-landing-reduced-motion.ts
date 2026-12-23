import { useSyncExternalStore } from 'react'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(listener: () => void) {
  preference.addEventListener('change', listener)
  return () => preference.removeEventListener('change', listener)
}

// The shared MotionConfig handles transforms. Media, WebGL and custom scroll
// indicators also need to stop when the OS setting changes mid-visit.
export function useLandingReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference.matches)
}
