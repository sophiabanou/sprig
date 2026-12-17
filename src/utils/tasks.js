export function countLeft(tasks = []) {
  const leftCount = tasks.filter((task) => !task.isDone).length
  return leftCount === 0 ? 'All done' : `${leftCount} left`
}

export const HOURS = { min: 0, max: 999, step: 0.5 }

const HOURS_PATTERN = /^\d+([.,]\d{1,2})?$/

export function parseHours(text = '') {
  const trimmed = text.trim()
  if (!HOURS_PATTERN.test(trimmed)) return null
  const hours = Number(trimmed.replace(',', '.'))
  return hours <= HOURS.max ? hours : null
}

export function formatHours(hours = 0) {
  const number = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(hours)
  return `${number} ${hours === 1 ? 'hour' : 'hours'}`
}

export function sumHours(tasks = []) {
  return tasks.reduce((total, task) => total + (task.hoursSpent ?? 0), 0)
}
