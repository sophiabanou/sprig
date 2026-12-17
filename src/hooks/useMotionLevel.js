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

/* The motion level in effect: the animations setting, unless the device asks for reduced motion */
export function useMotionLevel() {
  const isSystemReduced = useSyncExternalStore(subscribe, getSnapshot)
  const motion = useSettingsStore((state) => state.motion)
  return isSystemReduced ? MOTION.REDUCED : motion
}
