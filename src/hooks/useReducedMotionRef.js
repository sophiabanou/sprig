import { useLayoutEffect, useRef } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/*
  The reduced motion preference as a ref, for animations that play once on a trigger.
  Reading it when they play, instead of listing it as a dependency, keeps them from
  replaying when the animations setting changes. Call it before the effects that read it.
*/
export function useReducedMotionRef() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const reducedMotionRef = useRef(prefersReducedMotion)

  useLayoutEffect(() => {
    reducedMotionRef.current = prefersReducedMotion
  }, [prefersReducedMotion])

  return reducedMotionRef
}
