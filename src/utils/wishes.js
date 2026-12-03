export const OTHER_CATEGORY = { id: null, name: 'Other', icon: 'gift', tone: 'neutral' }

const MAX_PRICE = 10000000
const PRICE_PATTERN = /^\d+([.,]\d{1,2})?$/

/* Reads a typed price in euro, with a dot or a comma for cents. Returns a number, or null when it is not a price. */
export function parsePrice(text = '') {
  const trimmed = text.trim().replace(/^€\s*|\s*€$/g, '')
  if (!PRICE_PATTERN.test(trimmed)) return null
  const number = Number(trimmed.replace(',', '.'))
  return number <= MAX_PRICE ? number : null
}

export function formatPrice(price = null) {
  if (price === null) return ''
  return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'EUR' }).format(price)
}

/* Adds https:// when the address has no scheme. Returns the full address, or an empty string when it is not one. */
export function normalizeLink(text = '') {
  const trimmed = text.trim()
  if (!trimmed) return ''
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const url = new URL(withScheme)
    return url.hostname.includes('.') ? url.href : ''
  } catch {
    return ''
  }
}

export function countWishes(count = 0) {
  return count === 1 ? '1 wish' : `${count} wishes`
}

export function sumPrices(wishes = []) {
  return wishes.reduce((total, wish) => total + (wish.price ?? 0), 0)
}

/* The count, with the total price when any wish has one */
export function describeWishes(wishes = []) {
  const hasPrices = wishes.some((wish) => wish.price !== null)
  const count = countWishes(wishes.length)
  return hasPrices ? `${count}, ${formatPrice(sumPrices(wishes))}` : count
}
