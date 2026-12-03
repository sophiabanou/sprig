import { useCallback, useState } from 'react'
import { useWishStore } from '../store/useWishStore'
import { useFormDrawer } from './useFormDrawer'
import { useUndoableDelete } from './useUndoableDelete'

/* Adds, edits and deletes wishlist categories from settings. Deleting moves the category's wishes to Other, and Undo brings them back. */
export function useCategoryActions() {
  const removeCategory = useWishStore((state) => state.removeCategory)
  const restoreCategory = useWishStore((state) => state.restoreCategory)
  const { isOpen, formKey, handleOpen, handleClose, handleClosed, closeWithMessage } = useFormDrawer()
  const [editingCategory, setEditingCategory] = useState(null)
  const { headingRef, handleDelete: deleteItem } = useUndoableDelete({
    noun: 'Category',
    remove: removeCategory,
    restore: restoreCategory,
  })

  const handleNew = useCallback(() => {
    setEditingCategory(null)
    handleOpen()
  }, [handleOpen])

  const handleEdit = useCallback(
    (category = {}) => {
      setEditingCategory(category)
      handleOpen()
    },
    [handleOpen],
  )

  const handleAdd = useCallback((category = {}) => closeWithMessage(`Category added: ${category.name}`), [closeWithMessage])
  const handleSave = useCallback((category = {}) => closeWithMessage(`Category updated: ${category.name}`), [closeWithMessage])
  const handleDelete = useCallback(({ id = '', name = '' } = {}) => deleteItem({ id, name }), [deleteItem])

  return {
    headingRef,
    isOpen,
    formKey,
    editingCategory,
    handleNew,
    handleEdit,
    handleAdd,
    handleSave,
    handleDelete,
    handleClose,
    handleClosed,
  }
}
