import { useCallback, useState } from 'react'
import { getCustomTone, getToneHue, isCustomTone } from '../utils/tones'

/* Remembers the last custom hue, so going back to the custom swatch after a preset brings it back */
export function useCustomHue({ value = '', onChange } = {}) {
  const isCustom = isCustomTone(value)
  const [lastHue, setLastHue] = useState(() => getToneHue(value))
  const hue = isCustom ? getToneHue(value) : lastHue

  const handleHueChange = useCallback(
    (nextHue) => {
      setLastHue(nextHue)
      onChange?.(getCustomTone(nextHue))
    },
    [onChange],
  )

  return { isCustom, hue, customTone: getCustomTone(hue), handleHueChange }
}
