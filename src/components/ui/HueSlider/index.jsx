import { memo, useCallback, useId } from 'react'
import { DEFAULT_CUSTOM_HUE, getCustomTone, getHueName, getToneStyle, HUE_RANGE } from '../../../utils/tones'
import styles from './HueSlider.module.css'

/* The hue name is shown next to the label, so the choice never relies on color alone */
function HueSlider({ label = 'Hue', value = DEFAULT_CUSTOM_HUE, onChange } = {}) {
  const inputId = useId()
  const hueName = getHueName(value)

  const handleChange = useCallback((event) => onChange?.(Number(event.target.value)), [onChange])

  return (
    <div className={`${styles.field} toneCustom`} style={getToneStyle(getCustomTone(value))}>
      <div className={styles.header}>
        <label htmlFor={inputId} className={`${styles.label} textLabel`}>
          {label}
        </label>
        <span className={`${styles.name} textCaption`} aria-hidden="true">
          {hueName}
        </span>
      </div>
      <input
        id={inputId}
        type="range"
        min={HUE_RANGE.min}
        max={HUE_RANGE.max}
        step={1}
        value={value}
        onChange={handleChange}
        aria-valuetext={`${hueName}, ${value}`}
        className={styles.input}
      />
    </div>
  )
}

export default memo(HueSlider)
