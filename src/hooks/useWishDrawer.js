import { useCallback, useState } from 'react'
import { useFormDrawer } from './useFormDrawer'

/* The drawer that adds or edits a wish. onAdded runs for a new wish, so the page can show the tab it lands in. */
export function useWishDrawer({ onAdded } = {}) {
  const { isOpen, formKey, handleOpen, handleClose, handleClosed, closeWithMessage } = useFormDrawer()
  const [editingWish, setEditingWish] = useState(null)

  const handleNew = useCallback(() => {
    setEditingWish(null)
    handleOpen()
  }, [handleOpen])

  const handleEdit = useCallback(
    (wish = {}) => {
      setEditingWish(wish)
      handleOpen()
    },
    [handleOpen],
  )

  const handleAdd = useCallback(
    (wish = {}) => {
      onAdded?.(wish)
      closeWithMessage(`Wish added: ${wish.title}`)
    },
    [onAdded, closeWithMessage],
  )

  const handleSave = useCallback(
    (wish = {}) => {
      closeWithMessage(`Wish updated: ${wish.title}`)
    },
    [closeWithMessage],
  )

  return { isOpen, formKey, editingWish, handleNew, handleEdit, handleAdd, handleSave, handleClose, handleClosed }
}
