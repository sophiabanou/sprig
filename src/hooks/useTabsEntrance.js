import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ENTRANCE, ENTRANCE_DELAY } from '../utils/motion'
import { useReducedMotionRef } from './useReducedMotionRef'

/*
  Plays once on mount, just after the page header: the bar rises in, the labels follow one by one and the pill pops into place.
  The bar and the labels drop their inline transform and opacity once they land. The pill keeps its transform, which holds its place.
*/
export function useTabsEntrance() {
  const rootRef = useRef(null)
  const reducedMotionRef = useReducedMotionRef()

  useLayoutEffect(() => {
    if (reducedMotionRef.current || !rootRef.current) return undefined

    const context = gsap.context(() => {
      gsap
        .timeline({ delay: ENTRANCE_DELAY.tabs, defaults: { ease: ENTRANCE.ease, duration: ENTRANCE.duration } })
        .from('[role="tablist"]', { y: ENTRANCE.rise, opacity: 0, clearProps: 'transform,opacity' })
        .from('[role="tab"]', { y: ENTRANCE.rise / 2, opacity: 0, stagger: ENTRANCE.stagger, clearProps: 'transform,opacity' }, 0.1)
        .from('[data-pill-indicator]', { scale: 0.5, opacity: 0, ease: ENTRANCE.popEase }, 0.2)
    }, rootRef)

    return () => context.revert()
  }, [])

  return rootRef
}
