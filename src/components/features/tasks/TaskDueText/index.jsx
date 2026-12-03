import { memo } from 'react'
import { useChangeFade } from '../../../../hooks/useChangeFade'
import { useToday } from '../../../../hooks/useToday'
import { formatDueLabel } from '../../../../utils/dates'
import Icon from '../../../ui/Icon'
import styles from './TaskDueText.module.css'

function TaskDueText({ id = '', dueDate = '', isDone = false } = {}) {
  const today = useToday()
  const isOverdue = !isDone && dueDate < today
  const iconRef = useChangeFade(isOverdue)

  return (
    <span id={id} className={`${styles.text} ${isOverdue ? styles.overdue : ''} textCaption`}>
      <span ref={iconRef} className={styles.icon}>
        <Icon name={isOverdue ? 'alert' : 'calendar'} size="sm" />
      </span>
      {formatDueLabel(dueDate, today)}
    </span>
  )
}

export default memo(TaskDueText)
