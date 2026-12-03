import { memo, useCallback, useId } from 'react'
import { useWishForm } from '../../../../hooks/useWishForm'
import { useWishStore } from '../../../../store/useWishStore'
import Button from '../../../ui/Button'
import Icon from '../../../ui/Icon'
import TextField from '../../../ui/TextField'
import CategoryPicker from '../CategoryPicker'
import styles from './WishForm.module.css'

/* Adds a new wish, or edits the given one when wish is set */
function WishForm({ wish = null, initialCategoryId = null, headerAction = null, onAdd, onSave } = {}) {
  const addWish = useWishStore((state) => state.addWish)
  const updateWish = useWishStore((state) => state.updateWish)
  const headingId = useId()
  const isEditing = Boolean(wish)

  const handleCreate = useCallback(
    (values = {}) => {
      if (!addWish(values)) return
      onAdd?.(values)
    },
    [addWish, onAdd],
  )

  const handleUpdate = useCallback(
    (values = {}) => {
      updateWish(wish.id, values)
      onSave?.(values)
    },
    [wish, updateWish, onSave],
  )

  const {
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
  } = useWishForm({ onSubmit: isEditing ? handleUpdate : handleCreate, wish, initialCategoryId })

  return (
    <form ref={formRef} className={styles.form} aria-labelledby={headingId} onSubmit={handleSubmit} noValidate>
      <div className={styles.header}>
        <h2 id={headingId} className={`${styles.title} textHeadingBold`}>
          {isEditing ? 'Edit wish' : 'New wish'}
        </h2>
        {headerAction}
      </div>
      <TextField label="Wish" value={title} onChange={handleTitleChange} error={errors.title} isRequired isAutoFocused />
      <TextField label="Link" type="url" value={link} onChange={handleLinkChange} error={errors.link} isOptional />
      <div className={styles.price}>
        <TextField
          label="Price in euro"
          inputMode="decimal"
          value={price}
          onChange={handlePriceChange}
          error={errors.price}
          isOptional
        />
      </div>
      <CategoryPicker value={categoryId} onChange={handleCategoryChange} />
      <TextField label="Note" value={note} onChange={handleNoteChange} isMultiline isOptional />
      <Button type="submit" size="lg" className={styles.submit}>
        <Icon name={isEditing ? 'check' : 'plus'} />
        {isEditing ? 'Save changes' : 'Add wish'}
      </Button>
    </form>
  )
}

export default memo(WishForm)
