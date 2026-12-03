import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { CHEVRON_TURN } from '../utils/motion'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/*
  Turns a chevron a quarter turn when isOpen changes. The CSS holds the resting angle,
  so the tween clears its props when done. The first render stays still.
*/
export function useChevronTurn(isOpen = false) {
  const chevronRef = useRef(null)
  const previousRef = useRef(isOpen)
  const prefersReducedMotion = usePrefersReducedMotion()

  useLayoutEffect(() => {
    const chevron = chevronRef.current
    if (!chevron || previousRef.current === isOpen) return undefined
    previousRef.current = isOpen
    if (prefersReducedMotion) return undefined

    const tween = gsap.fromTo(
      chevron,
      { rotation: isOpen ? 0 : CHEVRON_TURN.angle },
      {
        rotation: isOpen ? CHEVRON_TURN.angle : 0,
        duration: CHEVRON_TURN.duration,
        ease: CHEVRON_TURN.ease,
        clearProps: 'transform',
      },
    )

    return () => tween.progress(1).kill()
  }, [isOpen, prefersReducedMotion])

  return chevronRef
}
