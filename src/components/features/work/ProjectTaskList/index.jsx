import { memo, useMemo } from 'react'
import { useListEntrance } from '../../../../hooks/useListEntrance'
import TaskRow from '../../tasks/TaskRow'
import styles from './ProjectTaskList.module.css'

const NO_IDS = new Set()

/* A plain card of task rows. Rows added in place slide in; opening another project does not animate. */
function ProjectTaskList({
  tasks = [],
  projectId = '',
  label,
  emptyText = 'No tasks yet.',
  movingIds = NO_IDS,
  onToggle,
  onMove,
  onEdit,
  onDelete,
} = {}) {
  const keys = useMemo(() => tasks.map((task) => task.id), [tasks])
  const listRef = useListEntrance(keys, projectId)

  if (tasks.length === 0) return <p className={`${styles.empty} textBody`}>{emptyText}</p>

  return (
    <ul ref={listRef} className={styles.list} aria-label={label}>
      {tasks.map((task) => (
        <TaskRow
          key={task.id}
          task={task}
          isMoving={movingIds.has(task.id)}
          onToggle={onToggle}
          onMove={onMove}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default memo(ProjectTaskList)
