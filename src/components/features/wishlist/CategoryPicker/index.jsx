import { memo, useCallback, useEffect, useId, useRef, useState } from 'react'
import { useNewCategory } from '../../../../hooks/useNewCategory'
import { useWishStore } from '../../../../store/useWishStore'
import { OTHER_CATEGORY } from '../../../../utils/wishes'
import FieldReveal from '../../../ui/FieldReveal'
import Fieldset from '../../../ui/Fieldset'
import Icon from '../../../ui/Icon'
import CategoryChip from '../CategoryChip'
import NewCategoryFields from '../NewCategoryFields'
import styles from './CategoryPicker.module.css'

/* Other has no id, so its radio carries an empty value */
const OTHER_VALUE = ''

/* Each chip shows its category's tone. A category added here is picked right away and its chip takes focus. */
function CategoryPicker({ value = null, onChange } = {}) {
  const categories = useWishStore((state) => state.categories)
  const name = useId()
  const chipsRef = useRef(null)
  const [focusId, setFocusId] = useState(null)

  const handleChange = useCallback((id = OTHER_VALUE) => onChange?.(id || null), [onChange])

  const handleAdded = useCallback(
    (id = null) => {
      onChange?.(id)
      setFocusId(id)
    },
    [onChange],
  )

  useEffect(() => {
    if (!focusId) return
    chipsRef.current?.querySelector(`input[value="${focusId}"]`)?.focus()
    setFocusId(null)
  }, [focusId])

  const {
    isOpen,
    name: newName,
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
  } = useNewCategory({ onAdded: handleAdded })

  return (
    <div className={styles.picker}>
      <Fieldset legend="Category">
        <div ref={chipsRef} className={styles.chips}>
          {categories.map((category) => (
            <CategoryChip
              key={category.id}
              name={name}
              value={category.id}
              label={category.name}
              icon={category.icon}
              tone={category.tone}
              isChecked={category.id === value}
              onChange={handleChange}
            />
          ))}
          <CategoryChip
            name={name}
            value={OTHER_VALUE}
            label={OTHER_CATEGORY.name}
            icon={OTHER_CATEGORY.icon}
            tone={OTHER_CATEGORY.tone}
            isChecked={value === null}
            onChange={handleChange}
          />
          <button
            ref={toggleRef}
            type="button"
            className={`${styles.newButton} textButton`}
            aria-expanded={isOpen}
            onClick={handleToggle}
          >
            <Icon name="plus" size="sm" />
            New category
          </button>
        </div>
      </Fieldset>
      <FieldReveal isVisible={isOpen}>
        <NewCategoryFields
          sectionRef={sectionRef}
          name={newName}
          icon={icon}
          tone={tone}
          errors={errors}
          onNameChange={handleNameChange}
          onNameKeyDown={handleNameKeyDown}
          onIconChange={handleIconChange}
          onToneChange={handleToneChange}
          onAdd={handleAdd}
          onCancel={handleCancel}
        />
      </FieldReveal>
    </div>
  )
}

export default memo(CategoryPicker)
