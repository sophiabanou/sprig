import { useLayoutEffect, useRef } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/*
  The reduced motion preference as a ref, for animations that play once on a trigger.
  Reading it when they play, instead of listing it as a dependency, keeps them from
  replaying when the animations setting changes. Call it before the effects that read it.
  Pass isInteraction for animations that also play at subtle motion.
*/
export function useReducedMotionRef({ isInteraction = false } = {}) {
  const prefersReducedMotion = usePrefersReducedMotion({ isInteraction })
  const reducedMotionRef = useRef(prefersReducedMotion)

  useLayoutEffect(() => {
    reducedMotionRef.current = prefersReducedMotion
  }, [prefersReducedMotion])

  return reducedMotionRef
}
