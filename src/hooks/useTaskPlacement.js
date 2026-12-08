import { useCallback, useMemo, useState } from 'react'
import { useTaskStore } from '../store/useTaskStore'

/*
  Splits tasks into open and done. A toggled task stays in the list it sat in (pending holds that list)
  until its row has played its strike and left, then onSettle moves it to the other list.
  Toggling it back before then simply keeps it in place.
*/
export function useTaskPlacement(tasks = []) {
  const toggleTask = useTaskStore((state) => state.toggleTask)
  const [pending, setPending] = useState(() => new Map())

  const handleToggle = useCallback(
    ({ id = '', isDone = false } = {}) => {
      setPending((previous) => (previous.has(id) ? previous : new Map(previous).set(id, isDone)))
      toggleTask(id)
    },
    [toggleTask],
  )

  const handleSettle = useCallback(
    (id = '') =>
      setPending((previous) => {
        const next = new Map(previous)
        next.delete(id)
        return next
      }),
    [],
  )

  const placement = useMemo(() => {
    const open = []
    const done = []
    const movingIds = new Set()
    tasks.forEach((task) => {
      const isPending = pending.has(task.id)
      const isPlacedDone = isPending ? pending.get(task.id) : task.isDone
      if (isPending && isPlacedDone !== task.isDone) movingIds.add(task.id)
      ;(isPlacedDone ? done : open).push(task)
    })
    return { open, done, movingIds }
  }, [tasks, pending])

  return { ...placement, handleToggle, handleSettle }
}
