import { useCallback, useRef } from 'react'
import gsap from 'gsap'
import { getCollapsedState } from '../utils/collapse'
import { ENTRANCE, SWAP_DURATION } from '../utils/motion'
import { useReducedMotionRef } from './useReducedMotionRef'

/*
  Fades and collapses a row, then runs the callback that removes it. The last row of a list only fades,
  quickly, since the empty state takes its place. Further calls are ignored while it leaves,
  and focus stays put until the callback moves it.
  Pass targetRef to make a larger element leave in the row's place, such as a group whose last row this is.
*/
export function useRowExit(targetRef = null) {
  const rowRef = useRef(null)
  const isExitingRef = useRef(false)
  const reducedMotionRef = useReducedMotionRef()

  const exit = useCallback(
    (onDone) => {
      const row = targetRef?.current ?? rowRef.current
      if (isExitingRef.current) return
      isExitingRef.current = true
      if (!row || reducedMotionRef.current) {
        onDone?.()
        return
      }

      const isOnly = !row.previousElementSibling && !row.nextElementSibling
      if (isOnly) {
        gsap.to(row, { opacity: 0, duration: SWAP_DURATION, ease: 'power1.out', onComplete: onDone })
        return
      }

      gsap
        .timeline({ onComplete: onDone })
        .to(row, { opacity: 0, duration: ENTRANCE.fieldDuration, ease: ENTRANCE.ease })
        .to(row, {
          ...getCollapsedState(row),
          overflow: 'hidden',
          duration: ENTRANCE.fieldDuration,
          ease: ENTRANCE.ease,
        })
    },
    [targetRef],
  )

  return { rowRef, exit }
}
