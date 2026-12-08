import { useMemo } from 'react'
import { useHabitStore } from '../store/useHabitStore'
import { useTaskStore } from '../store/useTaskStore'
import { getTodaySummary } from '../utils/stats'
import { useToday } from './useToday'

export function useTodaySummary() {
  const habits = useHabitStore((state) => state.habits)
  const log = useHabitStore((state) => state.log)
  const tasks = useTaskStore((state) => state.tasks)
  const today = useToday()

  return useMemo(() => getTodaySummary(habits, log, tasks, today), [habits, log, tasks, today])
}
