import { useSyncExternalStore } from 'react'
import { MOTION, useSettingsStore } from '../store/useSettingsStore'

const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(callback) {
  const mediaQuery = window.matchMedia(QUERY)
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/* True when the device asks for reduced motion or animations are turned off in settings */
export function usePrefersReducedMotion() {
  const isSystemReduced = useSyncExternalStore(subscribe, getSnapshot)
  const isSettingReduced = useSettingsStore((state) => state.motion === MOTION.REDUCED)
  return isSystemReduced || isSettingReduced
}
