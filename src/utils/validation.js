import { toDateKey } from './dates'
import { HOURS, parseHours } from './tasks'

export const HABIT_TARGET = { min: 1, max: 99 }

const MESSAGES = {
  taskTitle: 'Enter a name for the task.',
  dateMissing: 'Pick a date, or choose another option.',
  datePast: 'Pick today or a later date.',
  taskHours: `Enter hours from ${HOURS.min} to ${HOURS.max}, like 1.5, or leave it empty.`,
  habitName: 'Enter a name for the habit.',
  habitDuplicate: 'You already have a habit with this name.',
  projectName: 'Enter a name for the project.',
  projectDuplicate: 'You already have a project with this name.',
  habitTarget: `Enter a whole number from ${HABIT_TARGET.min} to ${HABIT_TARGET.max}.`,
}

/* Each validator returns an object of field name to message, empty when the values are valid. */
export function validateTask({ title = '', isDateChosen = false, date = '', hours = '' } = {}, keptDate = '') {
  const errors = {}
  if (!title.trim()) errors.title = MESSAGES.taskTitle
  if (isDateChosen && !date) errors.date = MESSAGES.dateMissing
  else if (isDateChosen && date < toDateKey() && date !== keptDate) errors.date = MESSAGES.datePast
  if (hours.trim() && parseHours(hours) === null) errors.hours = MESSAGES.taskHours
  return errors
}

export function validateHabit({ name = '', target = '' } = {}, existingNames = []) {
  const errors = {}
  const trimmedName = name.trim().toLowerCase()
  if (!trimmedName) errors.name = MESSAGES.habitName
  else if (existingNames.some((existing) => existing.toLowerCase() === trimmedName)) errors.name = MESSAGES.habitDuplicate

  const number = Number(target)
  if (target === '' || !Number.isInteger(number) || number < HABIT_TARGET.min || number > HABIT_TARGET.max) {
    errors.target = MESSAGES.habitTarget
  }
  return errors
}

export function validateProject({ name = '' } = {}, existingNames = []) {
  const errors = {}
  const trimmedName = name.trim().toLowerCase()
  if (!trimmedName) errors.name = MESSAGES.projectName
  else if (existingNames.some((existing) => existing.toLowerCase() === trimmedName)) errors.name = MESSAGES.projectDuplicate
  return errors
}

export function hasErrors(errors = {}) {
  return Object.keys(errors).length > 0
}
