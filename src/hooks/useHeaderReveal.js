import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ENTRANCE, ENTRANCE_DELAY } from '../utils/motion'
import { useReducedMotionRef } from './useReducedMotionRef'

/*
  Title letters rise one after another, then the subtitle and the action rise in. Runs when the header mounts or its title changes.
  Each piece drops its inline transform and opacity once it lands, since lingering transforms on every letter make later
  overlays costly to composite over the page.
*/
export function useHeaderReveal(text = '') {
  const headerRef = useRef(null)
  const reducedMotionRef = useReducedMotionRef()

  useLayoutEffect(() => {
    const header = headerRef.current
    if (reducedMotionRef.current || !header) return undefined

    const context = gsap.context(() => {
      const timeline = gsap
        .timeline({
          delay: ENTRANCE_DELAY.header,
          defaults: { ease: ENTRANCE.ease, duration: ENTRANCE.duration, clearProps: 'transform,opacity' },
        })
        .from('[data-reveal="letter"]', { yPercent: 60, opacity: 0, stagger: ENTRANCE.letterStagger })
        .from('[data-reveal="subtitle"]', { y: ENTRANCE.rise, opacity: 0 }, 0.15)

      if (header.querySelector('[data-reveal="action"]')) {
        timeline.from('[data-reveal="action"]', { y: ENTRANCE.rise, opacity: 0 }, 0.15 + ENTRANCE.stagger)
      }
    }, headerRef)

    return () => context.revert()
  }, [text])

  return headerRef
}
