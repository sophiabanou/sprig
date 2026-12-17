import { MOTION } from '../store/useSettingsStore'
import { useMotionLevel } from './useMotionLevel'

/*
  True when the animation should not play. Most animations only play at full motion.
  Interaction animations (hover, opening a modal, a dropdown or an accordion, habit rings
  filling, confetti) also play at subtle motion, so they pass isInteraction and stop only
  when animations are off or the device asks for reduced motion.
*/
export function usePrefersReducedMotion({ isInteraction = false } = {}) {
  const level = useMotionLevel()
  return isInteraction ? level === MOTION.REDUCED : level !== MOTION.FULL
}
