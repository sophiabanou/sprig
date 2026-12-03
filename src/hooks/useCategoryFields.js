import { useCallback, useMemo, useState } from 'react'
import { WISH_ICONS, useWishStore } from '../store/useWishStore'
import { validateCategory } from '../utils/validation'
import { useFormValidation } from './useFormValidation'

const DEFAULT_TONE = 'lilac'

/* Name, icon and tone of a category, starting from the given one when editing. Its own name does not count as taken. */
export function useCategoryFields(category = null) {
  const categories = useWishStore((state) => state.categories)
  const [name, setName] = useState(category?.name ?? '')
  const [icon, setIcon] = useState(category?.icon ?? WISH_ICONS[0])
  const [tone, setTone] = useState(category?.tone ?? DEFAULT_TONE)

  const existingNames = useMemo(
    () => categories.filter((item) => item.id !== category?.id).map((item) => item.name),
    [categories, category],
  )
  const validate = useCallback((formValues) => validateCategory(formValues, existingNames), [existingNames])
  const values = useMemo(() => ({ name }), [name])
  const { formRef, errors, checkForSubmit } = useFormValidation(validate, values)

  const reset = useCallback(() => {
    setName('')
    setIcon(WISH_ICONS[0])
    setTone(DEFAULT_TONE)
  }, [])

  const handleNameChange = useCallback((event) => setName(event.target.value), [])
  const handleIconChange = useCallback((value = WISH_ICONS[0]) => setIcon(value), [])
  const handleToneChange = useCallback((value = DEFAULT_TONE) => setTone(value), [])

  return {
    formRef,
    errors,
    name,
    icon,
    tone,
    checkForSubmit,
    reset,
    handleNameChange,
    handleIconChange,
    handleToneChange,
  }
}
