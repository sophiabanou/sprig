import { useMemo } from 'react'
import { useTaskStore } from '../store/useTaskStore'
import { getTaskStats } from '../utils/stats'
import { useToday } from './useToday'

export function useTaskStats() {
  const tasks = useTaskStore((state) => state.tasks)
  const today = useToday()

  return useMemo(() => getTaskStats(tasks, today), [tasks, today])
}
