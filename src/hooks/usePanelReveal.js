import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ENTRANCE, ENTRANCE_DELAY } from '../utils/motion'
import { getRouteSection } from '../utils/route'
import { useReducedMotionRef } from './useReducedMotionRef'

const HEADING = '[data-reveal="list-heading"]'
const BODY = '[data-reveal="list-body"]'
/* Only the rows of a list, not list items nested deeper. Grouped lists mark their headings and rows as items. */
const ROWS = `${BODY} > ul > li, ${BODY} [data-reveal="item"]`
const FOOTER = '[data-reveal="list-footer"]'

/*
  Reveals the panel when the page renders, just after the header and tabs, and again whenever its content changes.
  A link to a section scrolls past the header, so the panel then plays at once instead of waiting for it.
  A list card plays in two parts: the heading slides in from the side while its illustration pops in,
  then each row rises on its own, one after another. A list with no rows, and anything else, rises as a whole.
  A footer under the list, such as the Completed fold, rises last.
  With hasSharedHeading, a change of key keeps the heading still, for panels whose states share one heading.
*/
export function usePanelReveal(key = '', { hasSharedHeading = false } = {}) {
  const panelRef = useRef(null)
  const previousKeyRef = useRef(null)
  const reducedMotionRef = useReducedMotionRef()

  useLayoutEffect(() => {
    const isMount = previousKeyRef.current === null || previousKeyRef.current === key
    previousKeyRef.current = key
    const panel = panelRef.current
    if (reducedMotionRef.current || !panel) return undefined

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        delay: isMount && !getRouteSection() ? ENTRANCE_DELAY.panel : 0,
        defaults: { ease: ENTRANCE.ease, duration: ENTRANCE.duration, clearProps: 'transform,opacity' },
      })

      if (!panel.querySelector(HEADING)) {
        timeline.from(panel, { y: ENTRANCE.rise, opacity: 0 })
        return
      }

      const isHeadingStill = hasSharedHeading && !isMount
      if (!isHeadingStill) {
        timeline.from(`${HEADING} > :not(svg)`, { x: -ENTRANCE.rise, opacity: 0, stagger: ENTRANCE.stagger }, 0)
      }

      if (!isHeadingStill && panel.querySelector(`${HEADING} > svg`)) {
        timeline.from(
          `${HEADING} > svg`,
          { scale: 0.5, rotation: -12, opacity: 0, transformOrigin: '50% 50%', ease: ENTRANCE.popEase },
          0,
        )
      }

      if (panel.querySelector(ROWS)) {
        timeline.from(ROWS, { y: ENTRANCE.rise, opacity: 0, stagger: ENTRANCE.stagger }, isHeadingStill ? 0 : ENTRANCE.stagger * 2)
      } else {
        timeline.from(BODY, { y: ENTRANCE.rise, opacity: 0 }, isHeadingStill ? 0 : ENTRANCE.stagger * 2)
      }

      if (panel.querySelector(FOOTER)) {
        timeline.from(FOOTER, { y: ENTRANCE.rise, opacity: 0 }, `<+=${ENTRANCE.stagger * 2}`)
      }
    }, panelRef)

    return () => context.revert()
  }, [key, hasSharedHeading])

  return panelRef
}
