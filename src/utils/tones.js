export const TONES = ['lilac', 'mint', 'peach', 'lemon', 'sky', 'rose']

export const TONE_LABELS = {
  lilac: 'Lilac',
  mint: 'Mint',
  peach: 'Peach',
  lemon: 'Lemon',
  sky: 'Sky',
  rose: 'Rose',
}

/* A custom tone is saved as its hue, for example hue-210, and theme.css builds its colors from it */
export const CUSTOM_TONE_PREFIX = 'hue-'
export const DEFAULT_CUSTOM_HUE = 180
export const HUE_RANGE = { min: 0, max: 359 }

const HUE_NAMES = [
  [15, 'Pink'],
  [45, 'Red'],
  [75, 'Orange'],
  [105, 'Yellow'],
  [135, 'Lime'],
  [165, 'Green'],
  [195, 'Teal'],
  [225, 'Cyan'],
  [255, 'Blue'],
  [285, 'Indigo'],
  [315, 'Purple'],
  [345, 'Magenta'],
  [360, 'Pink'],
]

const toneStyleCache = new Map()

export function isCustomTone(color = '') {
  return typeof color === 'string' && color.startsWith(CUSTOM_TONE_PREFIX)
}

export function getToneHue(color = '', fallback = DEFAULT_CUSTOM_HUE) {
  if (!isCustomTone(color)) return fallback
  const hue = Number(color.slice(CUSTOM_TONE_PREFIX.length))
  return Number.isFinite(hue) ? hue : fallback
}

export function getCustomTone(hue = DEFAULT_CUSTOM_HUE) {
  const clamped = Math.min(Math.max(Math.round(hue), HUE_RANGE.min), HUE_RANGE.max)
  return `${CUSTOM_TONE_PREFIX}${clamped}`
}

export function getHueName(hue = DEFAULT_CUSTOM_HUE) {
  return HUE_NAMES.find(([limit]) => hue < limit)?.[1] ?? HUE_NAMES[0][1]
}

export function getToneClass(color = 'lilac') {
  if (isCustomTone(color)) return 'toneCustom'
  return `tone${color.charAt(0).toUpperCase()}${color.slice(1)}`
}

/* The hue is a plain number, so the inline style never holds a color. Cached so memoized children keep the same object. */
export function getToneStyle(color = '') {
  if (!isCustomTone(color)) return undefined
  const hue = getToneHue(color)
  if (!toneStyleCache.has(hue)) toneStyleCache.set(hue, { '--tone-hue': hue })
  return toneStyleCache.get(hue)
}
