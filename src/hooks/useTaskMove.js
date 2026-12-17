import { useCallback, useLayoutEffect, useState } from 'react'
import { useTaskPlacement } from './useTaskPlacement'

/*
  Open and done tasks, with toggled rows moving between the two lists. A row that held focus as it moved
  hands it to the same task in its new list, or to the Completed toggle when that list is folded, or to the heading.
*/
export function useTaskMove(tasks = [], { rootRef = null, toggleRef = null, headingRef = null } = {}) {
  const [focusTaskId, setFocusTaskId] = useState(null)
  const { open, done, movingIds, handleToggle, handleSettle } = useTaskPlacement(tasks)

  const handleMove = useCallback(
    (taskId = '', hadFocus = false) => {
      handleSettle(taskId)
      if (hadFocus) setFocusTaskId(taskId)
    },
    [handleSettle],
  )

  useLayoutEffect(() => {
    if (!focusTaskId) return
    setFocusTaskId(null)
    const checkbox = rootRef?.current?.querySelector(`[data-task-id="${focusTaskId}"] input[type="checkbox"]`)
    ;(checkbox ?? toggleRef?.current ?? headingRef?.current)?.focus()
  }, [focusTaskId, rootRef, toggleRef, headingRef])

  return { open, done, movingIds, handleToggle, handleMove }
}
