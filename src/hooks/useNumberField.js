import { useCallback } from 'react'

/* Steps a numeric string within min and max. Typing stays free so the field can be cleared while editing. */
export function useNumberField({ value = '', min = 0, max = Infinity, step: stepSize = 1, onChange } = {}) {
  const number = Number(value)
  const isAtMin = number <= min
  const isAtMax = number >= max

  const step = useCallback(
    (delta) => {
      const current = Number.isFinite(number) ? number : min
      const next = Math.round((current + delta) * 100) / 100
      onChange?.(String(Math.min(Math.max(next, min), max)))
    },
    [number, min, max, onChange],
  )

  const handleDecrease = useCallback(() => step(-stepSize), [step, stepSize])
  const handleIncrease = useCallback(() => step(stepSize), [step, stepSize])
  const handleInputChange = useCallback((event) => onChange?.(event.target.value), [onChange])

  return { isAtMin, isAtMax, handleDecrease, handleIncrease, handleInputChange }
}
