import { useCallback, useRef, useState } from 'react'
import { useAnnouncerStore } from '../store/useAnnouncerStore'

/*
  Open state for a drawer that holds a form. Each open bumps formKey so the form remounts fresh.
  The live region and the toast sit outside the modal drawer, where the page is inert while it is open,
  so an action passed to closeThen (or a message passed to closeWithMessage) runs only once the drawer has fully closed.
*/
export function useFormDrawer() {
  const announce = useAnnouncerStore((state) => state.announce)
  const [isOpen, setIsOpen] = useState(false)
  const [formKey, setFormKey] = useState(0)
  const pendingActionRef = useRef(null)

  const handleOpen = useCallback(() => {
    setFormKey((key) => key + 1)
    setIsOpen(true)
  }, [])

  const handleClose = useCallback(() => setIsOpen(false), [])

  const closeThen = useCallback((action = null) => {
    pendingActionRef.current = action
    setIsOpen(false)
  }, [])

  const closeWithMessage = useCallback((message = '') => closeThen(() => announce(message)), [closeThen, announce])

  const handleClosed = useCallback(() => {
    const action = pendingActionRef.current
    pendingActionRef.current = null
    action?.()
  }, [])

  return { isOpen, formKey, handleOpen, handleClose, handleClosed, closeThen, closeWithMessage }
}
