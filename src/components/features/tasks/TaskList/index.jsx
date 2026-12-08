import { memo, useMemo } from 'react'
import { useListEntrance } from '../../../../hooks/useListEntrance'
import TaskRow from '../TaskRow'
import styles from './TaskList.module.css'

const NO_IDS = new Set()

/* Task rows as separate cards, matching the rows of a list card. Rows added in place slide in. */
function TaskList({ tasks = [], listKey = '', label, movingIds = NO_IDS, onToggle, onMove, onEdit, onDelete } = {}) {
  const keys = useMemo(() => tasks.map((task) => task.id), [tasks])
  const listRef = useListEntrance(keys, listKey)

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

export default memo(TaskList)
