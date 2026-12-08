import { memo } from 'react'
import { formatHours } from '../../../../utils/tasks'
import Icon from '../../../ui/Icon'
import VisuallyHidden from '../../../ui/VisuallyHidden'
import styles from './TaskHoursText.module.css'

function TaskHoursText({ id = '', hours = 0, label = 'Time spent' } = {}) {
  return (
    <span id={id} className={`${styles.text} textCaption`}>
      <Icon name="clock" size="sm" />
      <VisuallyHidden>{`${label}: `}</VisuallyHidden>
      {formatHours(hours)}
    </span>
  )
}

export default memo(TaskHoursText)
