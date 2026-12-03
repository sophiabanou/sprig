import { memo, useCallback, useId } from 'react'
import { useCategoryFields } from '../../../../hooks/useCategoryFields'
import { WISH_ICONS, useWishStore } from '../../../../store/useWishStore'
import Button from '../../../ui/Button'
import ColorPicker from '../../../ui/ColorPicker'
import Icon from '../../../ui/Icon'
import IconPicker from '../../../ui/IconPicker'
import TextField from '../../../ui/TextField'
import styles from './CategoryForm.module.css'

/* Adds a new category, or edits the given one when category is set */
function CategoryForm({ category = null, headerAction = null, onAdd, onSave } = {}) {
  const addCategory = useWishStore((state) => state.addCategory)
  const updateCategory = useWishStore((state) => state.updateCategory)
  const headingId = useId()
  const isEditing = Boolean(category)
  const { formRef, errors, name, icon, tone, checkForSubmit, handleNameChange, handleIconChange, handleToneChange } =
    useCategoryFields(category)

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault()
      if (!checkForSubmit()) return
      const values = { name: name.trim(), icon, tone }
      if (isEditing) {
        updateCategory(category.id, values)
        onSave?.(values)
        return
      }
      if (addCategory(values)) onAdd?.(values)
    },
    [checkForSubmit, name, icon, tone, isEditing, category, updateCategory, addCategory, onSave, onAdd],
  )

  return (
    <form ref={formRef} className={styles.form} aria-labelledby={headingId} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <h2 id={headingId} className={`${styles.title} textHeadingBold`}>
          {isEditing ? 'Edit category' : 'New category'}
        </h2>
        {headerAction}
      </div>
      <TextField label="Name" value={name} onChange={handleNameChange} error={errors.name} isRequired isAutoFocused />
      <IconPicker icons={WISH_ICONS} value={icon} tone={tone} onChange={handleIconChange} />
      <ColorPicker value={tone} onChange={handleToneChange} />
      <Button type="submit" size="lg" className={styles.submit}>
        <Icon name={isEditing ? 'check' : 'plus'} />
        {isEditing ? 'Save changes' : 'Add category'}
      </Button>
    </form>
  )
}

export default memo(CategoryForm)
