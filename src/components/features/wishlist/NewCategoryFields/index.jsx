import { memo } from 'react'
import { WISH_ICONS } from '../../../../store/useWishStore'
import Button from '../../../ui/Button'
import ColorPicker from '../../../ui/ColorPicker'
import IconPicker from '../../../ui/IconPicker'
import TextField from '../../../ui/TextField'
import styles from './NewCategoryFields.module.css'

function NewCategoryFields({
  sectionRef = null,
  name = '',
  icon = WISH_ICONS[0],
  tone = 'lilac',
  errors = {},
  onNameChange,
  onNameKeyDown,
  onIconChange,
  onToneChange,
  onAdd,
  onCancel,
} = {}) {
  return (
    <div ref={sectionRef} className={styles.fields}>
      <TextField
        label="Category name"
        value={name}
        onChange={onNameChange}
        onKeyDown={onNameKeyDown}
        error={errors.name}
        isRequired
      />
      <IconPicker icons={WISH_ICONS} value={icon} tone={tone} onChange={onIconChange} />
      <ColorPicker value={tone} onChange={onToneChange} />
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onAdd}>
          Add category
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  )
}

export default memo(NewCategoryFields)
