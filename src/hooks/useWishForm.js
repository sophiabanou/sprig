import { useCallback, useMemo, useState } from 'react'
import { normalizeLink, parsePrice } from '../utils/wishes'
import { validateWish } from '../utils/validation'
import { useFormValidation } from './useFormValidation'

/* Starts empty for a new wish, or from the given wish when editing one. The price is typed as text and saved as a number. */
export function useWishForm({ onSubmit, wish = null, initialCategoryId = null } = {}) {
  const [title, setTitle] = useState(wish?.title ?? '')
  const [link, setLink] = useState(wish?.link ?? '')
  const [price, setPrice] = useState(wish?.price != null ? String(wish.price) : '')
  const [note, setNote] = useState(wish?.note ?? '')
  const [categoryId, setCategoryId] = useState(wish ? wish.categoryId : initialCategoryId)

  const values = useMemo(() => ({ title, link, price }), [title, link, price])
  const { formRef, errors, checkForSubmit } = useFormValidation(validateWish, values)

  const handleTitleChange = useCallback((event) => setTitle(event.target.value), [])
  const handleLinkChange = useCallback((event) => setLink(event.target.value), [])
  const handlePriceChange = useCallback((event) => setPrice(event.target.value), [])
  const handleNoteChange = useCallback((event) => setNote(event.target.value), [])
  const handleCategoryChange = useCallback((id = null) => setCategoryId(id), [])

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault()
      if (!checkForSubmit()) return
      onSubmit?.({
        title: title.trim(),
        link: normalizeLink(link),
        price: price.trim() ? parsePrice(price) : null,
        note: note.trim(),
        categoryId,
      })
    },
    [title, link, price, note, categoryId, onSubmit, checkForSubmit],
  )

  return {
    formRef,
    errors,
    title,
    link,
    price,
    note,
    categoryId,
    handleTitleChange,
    handleLinkChange,
    handlePriceChange,
    handleNoteChange,
    handleCategoryChange,
    handleSubmit,
  }
}
