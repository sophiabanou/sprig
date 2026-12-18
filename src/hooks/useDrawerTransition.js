import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { useOverlayStore } from '../store/useOverlayStore'
import { getDrawerOffscreen } from '../utils/drawer'
import { useReducedMotionRef } from './useReducedMotionRef'

const ONSCREEN = { x: 0, y: 0, xPercent: 0, yPercent: 0 }

/* When the field takes focus during the entrance, by which point the panel has nearly settled */
const FOCUS_AT = 0.3

/*
  Opening: the scrim fades in while the panel glides in. The field marked data-autofocus takes focus only once the
  panel has nearly settled, because on touch screens focusing it opens the keyboard, and the resize that causes
  would make the entrance stutter. Until then the dialog itself holds focus, so its name is announced first.
  The entrance waits two frames with the panel offscreen, so the slow first paint of a freshly mounted form happens
  before the clock starts. Otherwise that one long frame would swallow most of the glide and the panel would jump in.
  Closing plays a quicker reverse and only then closes the dialog, so focus returns after the panel leaves.
  Both start from wherever the panel is, so a close during a swipe or mid entrance stays smooth.
  The drawer counts as an open overlay from opening until its exit finishes, which pauses decorative loops behind it.
*/
export function useDrawerTransition(isOpen = false) {
  const dialogRef = useRef(null)
  const scrimRef = useRef(null)
  const panelRef = useRef(null)
  const timelineRef = useRef(null)
  const frameRef = useRef(null)
  const isCountedRef = useRef(false)
  const reducedMotionRef = useReducedMotionRef({ isInteraction: true })

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    const scrim = scrimRef.current
    const panel = panelRef.current
    if (!dialog || !scrim || !panel) return

    const offscreen = getDrawerOffscreen(panel)
    cancelAnimationFrame(frameRef.current)
    timelineRef.current?.kill()
    gsap.killTweensOf([scrim, panel])

    const setCounted = (isCounted) => {
      if (isCountedRef.current === isCounted) return
      isCountedRef.current = isCounted
      const { openOverlay, closeOverlay } = useOverlayStore.getState()
      if (isCounted) openOverlay()
      else closeOverlay()
    }

    if (isOpen) {
      if (dialog.open) return
      setCounted(true)
      dialog.showModal()
      dialog.focus({ preventScroll: true })
      const focusField = () => panel.querySelector('[data-autofocus]')?.focus({ preventScroll: true })

      if (reducedMotionRef.current) {
        gsap.set(scrim, { opacity: 1 })
        gsap.set(panel, ONSCREEN)
        focusField()
        return
      }

      const from = { ...offscreen, x: 0, y: 0, force3D: true }
      gsap.set(scrim, { opacity: 0 })
      gsap.set(panel, from)
      frameRef.current = requestAnimationFrame(() => {
        frameRef.current = requestAnimationFrame(() => {
          timelineRef.current = gsap
            .timeline()
            .fromTo(scrim, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' }, 0)
            .fromTo(panel, from, { ...ONSCREEN, duration: 0.6, ease: 'expo.out', force3D: true }, 0)
            .call(focusField, [], FOCUS_AT)
        })
      })
      return
    }

    if (!dialog.open) {
      setCounted(false)
      return
    }
    const duration = reducedMotionRef.current ? 0 : 0.3
    timelineRef.current = gsap
      .timeline({
        onComplete: () => {
          dialog.close()
          setCounted(false)
        },
      })
      .to(scrim, { opacity: 0, duration, ease: 'power2.in' }, 0)
      .to(panel, { ...offscreen, duration, ease: 'power3.in', force3D: true }, 0)
  }, [isOpen])

  useLayoutEffect(
    () => () => {
      cancelAnimationFrame(frameRef.current)
      timelineRef.current?.kill()
      if (isCountedRef.current) useOverlayStore.getState().closeOverlay()
    },
    [],
  )

  return { dialogRef, scrimRef, panelRef }
}
