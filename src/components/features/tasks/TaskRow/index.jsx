import { memo, useCallback, useId } from 'react'
import { useRowExit } from '../../../../hooks/useRowExit'
import { useRowMove } from '../../../../hooks/useRowMove'
import { useStrikeThrough } from '../../../../hooks/useStrikeThrough'
import { useTaskStore } from '../../../../store/useTaskStore'
import Checkbox from '../../../ui/Checkbox'
import IconButton from '../../../ui/IconButton'
import TaskDueText from '../TaskDueText'
import TaskHoursText from '../TaskHoursText'
import styles from './TaskRow.module.css'

/* With onToggle the parent owns the check, and isMoving tells the row to leave for the other list, calling onMove when gone */
function TaskRow({ task = {}, isMoving = false, onToggle, onMove, onEdit, onDelete } = {}) {
  const { id, title, description = '', dueDate, hoursSpent = null, isDone } = task
  const toggleTask = useTaskStore((state) => state.toggleTask)
  const inputId = useId()
  const dueId = useId()
  const hoursId = useId()
  const hasHours = hoursSpent > 0
  const describedBy = [dueDate && dueId, hasHours && hoursId].filter(Boolean).join(' ')

  const handleToggle = useCallback(() => (onToggle ? onToggle(task) : toggleTask(id)), [task, id, onToggle, toggleTask])
  const { rowRef, exit } = useRowExit()
  const handleMove = useCallback((hadFocus = false) => onMove?.(id, hadFocus), [id, onMove])
  const isLeaving = useRowMove({ isMoving, rowRef, exit, onMove: handleMove })
  const strikeRef = useStrikeThrough(isDone)

  const handleEdit = useCallback(() => onEdit?.(task), [task, onEdit])
  const handleDelete = useCallback(() => exit(() => onDelete?.(task)), [task, onDelete, exit])

  return (
    <li ref={rowRef} className={styles.row} data-task-id={id} inert={isLeaving}>
      <div className={styles.checkbox}>
        <Checkbox
          id={inputId}
          isChecked={isDone}
          onChange={handleToggle}
          describedBy={describedBy || undefined}
        />
      </div>
      <div className={styles.text}>
        <label htmlFor={inputId} className={`${styles.title} textButton`}>
          <span ref={strikeRef} className={`${styles.strike} ${isDone ? styles.done : ''}`}>
            {title}
          </span>
        </label>
        {(dueDate || hasHours) && (
          <div className={styles.meta}>
            {dueDate && <TaskDueText id={dueId} dueDate={dueDate} isDone={isDone} />}
            {hasHours && <TaskHoursText id={hoursId} hours={hoursSpent} />}
          </div>
        )}
        {description && <p className={`${styles.description} textCaption`}>{description}</p>}
      </div>
      <div className={styles.actions}>
        <IconButton label={`Edit ${title}`} icon="pencil" onClick={handleEdit} />
        <IconButton label={`Delete ${title}`} icon="trash" onClick={handleDelete} />
      </div>
    </li>
  )
}

export default memo(TaskRow)
