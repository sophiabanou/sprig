import { memo, useCallback } from 'react'
import { getToneClass } from '../../../../utils/tones'
import Icon from '../../../ui/Icon'
import styles from './CategoryChip.module.css'

function CategoryChip({ name = '', value = '', label = '', icon = '', tone = 'lilac', isChecked = false, onChange } = {}) {
  const handleChange = useCallback(() => onChange?.(value), [onChange, value])

  return (
    <label className={`${styles.chip} ${getToneClass(tone)} textButton`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={isChecked}
        onChange={handleChange}
        className={styles.input}
      />
      <Icon name={icon} size="sm" className={styles.icon} />
      {label}
    </label>
  )
}

export default memo(CategoryChip)
