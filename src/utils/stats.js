import { getPeriodKey, HABIT_FREQUENCY } from '../store/useHabitStore'
import { addDays, daysBetween, fromDateKey, startOfMonth, startOfWeek, toDateKey } from './dates'
import { formatPrice, sumPrices } from './wishes'
import { sumHours } from './tasks'

/* Formatting */

const NUMBER_FORMAT = new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 })
const PERCENT_FORMAT = new Intl.NumberFormat(undefined, { style: 'percent' })

export function formatCount(count = 0, singular = '', plural = `${singular}s`) {
  return `${NUMBER_FORMAT.format(count)} ${count === 1 ? singular : plural}`
}

/* Habits */

function isHabitComplete(habit = {}, log = {}, date = new Date()) {
  return (log[habit.id]?.[getPeriodKey(habit.frequency, date)] ?? 0) >= habit.target
}

/* Days in a row a daily habit was completed, counting back from today. An unfinished today does not break the streak yet. */
export function getStreak(habit = {}, log = {}, todayKey = toDateKey()) {
  const createdKey = toDateKey(new Date(habit.createdAt ?? Date.now()))
  let dayKey = isHabitComplete(habit, log, fromDateKey(todayKey)) ? todayKey : addDays(todayKey, -1)
  let streak = 0
  while (daysBetween(createdKey, dayKey) >= 0 && isHabitComplete(habit, log, fromDateKey(dayKey))) {
    streak += 1
    dayKey = addDays(dayKey, -1)
  }
  return streak
}

/* Share of daily habit check ins done from Monday to today, counting each habit only from the day it was made */
function getWeekRate(habits = [], log = {}, todayKey = toDateKey()) {
  const mondayKey = toDateKey(startOfWeek(fromDateKey(todayKey)))
  let doneCount = 0
  let totalCount = 0
  for (let dayKey = mondayKey; daysBetween(dayKey, todayKey) >= 0; dayKey = addDays(dayKey, 1)) {
    habits.forEach((habit) => {
      if (daysBetween(toDateKey(new Date(habit.createdAt ?? 0)), dayKey) < 0) return
      totalCount += 1
      if (isHabitComplete(habit, log, fromDateKey(dayKey))) doneCount += 1
    })
  }
  return totalCount === 0 ? null : doneCount / totalCount
}

export function getHabitStats(habits = [], log = {}, todayKey = toDateKey()) {
  const today = fromDateKey(todayKey)
  const daily = habits.filter((habit) => habit.frequency === HABIT_FREQUENCY.DAILY)
  const weekly = habits.filter((habit) => habit.frequency === HABIT_FREQUENCY.WEEKLY)
  const dailyDone = daily.filter((habit) => isHabitComplete(habit, log, today)).length
  const weeklyDone = weekly.filter((habit) => isHabitComplete(habit, log, today)).length
  const bestStreak = Math.max(0, ...daily.map((habit) => getStreak(habit, log, todayKey)))
  const weekRate = getWeekRate(daily, log, todayKey)

  return {
    isEmpty: habits.length === 0,
    primary: { label: 'Done today', value: `${dailyDone} of ${daily.length}` },
    details: [
      { label: 'Best streak', value: formatCount(bestStreak, 'day') },
      { label: 'This week', value: weekRate === null ? 'Not started' : PERCENT_FORMAT.format(weekRate) },
      ...(weekly.length > 0 ? [{ label: 'Weekly habits', value: `${weeklyDone} of ${weekly.length}` }] : []),
    ],
  }
}

/* Today */

/* One line about what is left today: daily habits not done yet and personal tasks due today or overdue */
export function getTodaySummary(habits = [], log = {}, tasks = [], todayKey = toDateKey()) {
  const today = fromDateKey(todayKey)
  const daily = habits.filter((habit) => habit.frequency === HABIT_FREQUENCY.DAILY)
  const due = tasks.filter((task) => task.projectId === null && task.dueDate && task.dueDate <= todayKey)
  const habitsLeft = daily.filter((habit) => !isHabitComplete(habit, log, today)).length
  const tasksLeft = due.filter((task) => !task.isDone).length

  if (habitsLeft === 0 && tasksLeft === 0) {
    return daily.length > 0 || due.length > 0 ? 'Everything for today is done. Well played.' : 'Nothing planned for today. Enjoy it.'
  }
  const parts = [habitsLeft > 0 && formatCount(habitsLeft, 'habit'), tasksLeft > 0 && formatCount(tasksLeft, 'task')]
  return `You have ${parts.filter(Boolean).join(' and ')} left for today.`
}

/* Tasks */

function isDoneSince(task = {}, since = 0) {
  return task.isDone && (task.completedAt ?? 0) >= since
}

export function getTaskStats(tasks = [], todayKey = toDateKey()) {
  const weekStart = startOfWeek(fromDateKey(todayKey)).getTime()
  const personal = tasks.filter((task) => task.projectId === null)
  const open = personal.filter((task) => !task.isDone)

  return {
    isEmpty: personal.length === 0,
    primary: { label: 'Open', value: formatCount(open.length, 'task') },
    details: [
      { label: 'Due today', value: String(open.filter((task) => task.dueDate === todayKey).length) },
      { label: 'Overdue', value: String(open.filter((task) => task.dueDate && task.dueDate < todayKey).length) },
      { label: 'Done this week', value: String(personal.filter((task) => isDoneSince(task, weekStart)).length) },
    ],
  }
}

/* Work */

export function getWorkStats(projects = [], tasks = [], todayKey = toDateKey()) {
  const weekStart = startOfWeek(fromDateKey(todayKey)).getTime()
  const work = tasks.filter((task) => task.projectId !== null)
  const doneThisWeek = work.filter((task) => isDoneSince(task, weekStart))

  return {
    isEmpty: projects.length === 0,
    primary: { label: 'Hours this week', value: formatCount(sumHours(doneThisWeek), 'hour') },
    details: [
      { label: 'Active projects', value: String(projects.filter((project) => !project.isArchived).length) },
      { label: 'Open tasks', value: String(work.filter((task) => !task.isDone).length) },
      { label: 'Done this week', value: String(doneThisWeek.length) },
    ],
  }
}

/* Wishlist */

export function getWishStats(wishes = [], todayKey = toDateKey()) {
  const monthStart = startOfMonth(fromDateKey(todayKey)).getTime()
  const wanted = wishes.filter((wish) => !wish.isBought)
  const hasPrices = wanted.some((wish) => wish.price !== null)

  return {
    isEmpty: wishes.length === 0,
    primary: { label: 'Wanted', value: formatCount(wanted.length, 'wish', 'wishes') },
    details: [
      { label: 'Total', value: hasPrices ? formatPrice(sumPrices(wanted)) : 'No prices' },
      { label: 'Got this month', value: String(wishes.filter((wish) => wish.isBought && (wish.boughtAt ?? 0) >= monthStart).length) },
    ],
  }
}
