import { useCallback } from 'react'
import { useWishStore } from '../store/useWishStore'
import { useUndoableDelete } from './useUndoableDelete'

export function useWishDelete() {
  const remove = useWishStore((state) => state.removeWish)
  const restore = useWishStore((state) => state.restoreWish)
  const { headingRef, handleDelete: deleteItem } = useUndoableDelete({ noun: 'Wish', remove, restore })

  const handleDelete = useCallback(({ id = '', title = '' } = {}) => deleteItem({ id, name: title }), [deleteItem])

  return { headingRef, handleDelete }
}
