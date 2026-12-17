import { useCallback } from 'react'
import { useProjectStore } from '../store/useProjectStore'
import { useTaskStore } from '../store/useTaskStore'
import { useUndoableDelete } from './useUndoableDelete'

/* Deletes a project together with its tasks, which Undo brings back and opens again */
export function useProjectDelete({ headingRef = null, selectProject } = {}) {
  const removeProject = useProjectStore((state) => state.removeProject)
  const restoreProject = useProjectStore((state) => state.restoreProject)
  const removeProjectTasks = useTaskStore((state) => state.removeProjectTasks)
  const restoreTasks = useTaskStore((state) => state.restoreTasks)

  const remove = useCallback(
    (id) => {
      const project = removeProject(id)
      if (!project) return null
      return { project, tasks: removeProjectTasks(id) }
    },
    [removeProject, removeProjectTasks],
  )

  const restore = useCallback(
    ({ project = null, tasks = [] } = {}) => {
      if (!project) return
      restoreProject(project)
      restoreTasks(tasks)
      selectProject?.(project.project.id)
    },
    [restoreProject, restoreTasks, selectProject],
  )

  return useUndoableDelete({ noun: 'Project', remove, restore, headingRef })
}
