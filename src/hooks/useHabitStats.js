import { useMemo } from 'react'
import { useHabitStore } from '../store/useHabitStore'
import { getHabitStats } from '../utils/stats'
import { useToday } from './useToday'

export function useHabitStats() {
  const habits = useHabitStore((state) => state.habits)
  const log = useHabitStore((state) => state.log)
  const today = useToday()

  return useMemo(() => getHabitStats(habits, log, today), [habits, log, today])
}
