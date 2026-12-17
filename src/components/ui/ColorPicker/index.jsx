import { memo, useCallback, useId } from 'react'
import { useChangePop } from '../../../hooks/useChangePop'
import { useCustomHue } from '../../../hooks/useCustomHue'
import { CUSTOM_TONE_PREFIX, TONE_LABELS, TONES } from '../../../utils/tones'
import ColorSwatch from '../ColorSwatch'
import FieldReveal from '../FieldReveal'
import Fieldset from '../Fieldset'
import HueSlider from '../HueSlider'
import styles from './ColorPicker.module.css'

/* Preset tones plus a custom swatch that opens a hue slider. Dragging the slider keeps the check still. */
function ColorPicker({ value = TONES[0], onChange } = {}) {
  const name = useId()
  const { isCustom, hue, customTone, handleHueChange } = useCustomHue({ value, onChange })
  const checkRef = useChangePop(isCustom ? CUSTOM_TONE_PREFIX : value)
  const handleChange = useCallback((event) => onChange?.(event.target.value), [onChange])

  return (
    <Fieldset legend="Color">
      <div className={styles.options}>
        {TONES.map((color) => (
          <ColorSwatch
            key={color}
            name={name}
            color={color}
            label={TONE_LABELS[color]}
            isChecked={color === value}
            checkRef={color === value ? checkRef : null}
            onChange={handleChange}
          />
        ))}
        <ColorSwatch
          name={name}
          color={customTone}
          label="Custom"
          isChecked={isCustom}
          isCustom
          checkRef={isCustom ? checkRef : null}
          onChange={handleChange}
        />
      </div>
      <FieldReveal isVisible={isCustom} isInteraction>
        <HueSlider value={hue} onChange={handleHueChange} />
      </FieldReveal>
    </Fieldset>
  )
}

export default memo(ColorPicker)
