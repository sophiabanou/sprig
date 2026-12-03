import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ENTRANCE } from '../utils/motion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/* Fades the element in whenever value changes. The first render stays still. */
export function useChangeFade(value) {
  const elementRef = useRef(null)
  const previousValueRef = useRef(value)
  const prefersReducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const element = elementRef.current
    if (!element || previousValueRef.current === value) return undefined
    previousValueRef.current = value
    if (prefersReducedMotion) return undefined

    const tween = gsap.fromTo(
      element,
      { opacity: 0 },
      { opacity: 1, duration: ENTRANCE.fieldDuration, ease: ENTRANCE.ease, clearProps: 'opacity' },
    )
    return () => tween.kill()
  }, [value, prefersReducedMotion])

  return elementRef
}
