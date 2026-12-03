import { useCallback, useEffect, useRef, useState } from 'react'
import { useAnnouncerStore } from '../store/useAnnouncerStore'
import { useWishStore } from '../store/useWishStore'
import { useCategoryFields } from './useCategoryFields'

/*
  The inline fields that add a category from inside the wish form. They sit inside the wish form's element,
  so Enter in the name adds the category instead of submitting the wish.
  Opening moves focus to the name, and closing without adding returns it to the toggle.
*/
export function useNewCategory({ onAdded } = {}) {
  const addCategory = useWishStore((state) => state.addCategory)
  const announce = useAnnouncerStore((state) => state.announce)
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef(null)
  const shouldReturnFocusRef = useRef(false)
  const {
    formRef: sectionRef,
    errors,
    name,
    icon,
    tone,
    checkForSubmit,
    reset,
    handleNameChange,
    handleIconChange,
    handleToneChange,
  } = useCategoryFields()

  useEffect(() => {
    if (isOpen) {
      sectionRef.current?.querySelector('input')?.focus()
      return
    }
    if (!shouldReturnFocusRef.current) return
    shouldReturnFocusRef.current = false
    toggleRef.current?.focus()
  }, [isOpen, sectionRef])

  const handleToggle = useCallback(() => {
    shouldReturnFocusRef.current = isOpen
    setIsOpen(!isOpen)
    if (isOpen) reset()
  }, [isOpen, reset])

  const handleCancel = useCallback(() => {
    shouldReturnFocusRef.current = true
    setIsOpen(false)
    reset()
  }, [reset])

  const handleAdd = useCallback(() => {
    if (!checkForSubmit()) return
    const id = addCategory({ name, icon, tone })
    if (!id) return
    announce(`Category added: ${name.trim()}`)
    setIsOpen(false)
    reset()
    onAdded?.(id)
  }, [checkForSubmit, addCategory, name, icon, tone, announce, reset, onAdded])

  const handleNameKeyDown = useCallback(
    (event) => {
      if (event.key !== 'Enter') return
      event.preventDefault()
      handleAdd()
    },
    [handleAdd],
  )

  return {
    isOpen,
    name,
    icon,
    tone,
    errors,
    sectionRef,
    toggleRef,
    handleToggle,
    handleCancel,
    handleAdd,
    handleNameChange,
    handleNameKeyDown,
    handleIconChange,
    handleToneChange,
  }
}
