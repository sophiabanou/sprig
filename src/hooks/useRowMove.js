import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { TASK_MOVE_DELAY } from '../utils/motion'
import { useReducedMotionRef } from './useReducedMotionRef'

/*
  While isMoving, waits for the strike, then plays the row exit and calls onMove with whether the row held focus.
  The row turns inert once it starts leaving, so a late click cannot pull it back halfway.
*/
export function useRowMove({ isMoving = false, rowRef = null, exit, onMove } = {}) {
  const [isLeaving, setIsLeaving] = useState(false)
  const reducedMotionRef = useReducedMotionRef()
  const onMoveRef = useRef(onMove)
  onMoveRef.current = onMove

  useEffect(() => {
    if (!isMoving) return undefined
    const delay = reducedMotionRef.current ? 0 : TASK_MOVE_DELAY
    const call = gsap.delayedCall(delay, () => {
      const hadFocus = Boolean(rowRef?.current?.contains(document.activeElement))
      setIsLeaving(true)
      exit?.(() => onMoveRef.current?.(hadFocus))
    })
    return () => call.kill()
  }, [isMoving, rowRef, exit])

  return isLeaving
}
