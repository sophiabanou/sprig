import { memo } from 'react'
import { getToneClass, getToneStyle } from '../../../utils/tones'
import Icon from '../Icon'
import VisuallyHidden from '../VisuallyHidden'
import styles from './ColorSwatch.module.css'

/* A radio shown as a round swatch. The custom swatch shows every hue until it is chosen. */
function ColorSwatch({ name = '', color = '', label = '', isChecked = false, isCustom = false, checkRef = null, onChange } = {}) {
  return (
    <label className={`${styles.option} ${getToneClass(color)}`} style={getToneStyle(color)}>
      <input
        type="radio"
        name={name}
        value={color}
        checked={isChecked}
        onChange={onChange}
        className={styles.input}
      />
      <span className={`${styles.swatch} ${isCustom && !isChecked ? styles.wheel : ''}`}>
        {isChecked && (
          <span ref={checkRef} className={styles.check}>
            <Icon name="check" size="sm" />
          </span>
        )}
      </span>
      <VisuallyHidden>{label}</VisuallyHidden>
    </label>
  )
}

export default memo(ColorSwatch)
