import { useMemo } from 'react'
import { useProjectStore } from '../store/useProjectStore'
import { useTaskStore } from '../store/useTaskStore'
import { getWorkStats } from '../utils/stats'
import { useToday } from './useToday'

export function useWorkStats() {
  const projects = useProjectStore((state) => state.projects)
  const tasks = useTaskStore((state) => state.tasks)
  const today = useToday()

  return useMemo(() => getWorkStats(projects, tasks, today), [projects, tasks, today])
}
