import { memo, useCallback } from 'react'
import { getToneClass, getToneStyle } from '../../../../utils/tones'
import Icon from '../../../ui/Icon'
import VisuallyHidden from '../../../ui/VisuallyHidden'
import styles from './ProjectListItem.module.css'

function ProjectListItem({ project = {}, isSelected = false, onSelect } = {}) {
  const { id = '', name = '', tone = 'mint', openCount = 0 } = project

  const handleClick = useCallback(() => onSelect?.(project), [project, onSelect])

  return (
    <li>
      <button
        type="button"
        className={`${styles.item} ${getToneClass(tone)}`}
        style={getToneStyle(tone)}
        data-project-id={id}
        aria-current={isSelected ? 'true' : undefined}
        onClick={handleClick}
      >
        <span className={styles.dot} aria-hidden="true" />
        <span className={`${styles.name} textButton`}>{name}</span>
        {openCount > 0 && (
          <span className={`${styles.count} textCaption`}>
            {openCount}
            <VisuallyHidden>{openCount === 1 ? ' open task' : ' open tasks'}</VisuallyHidden>
          </span>
        )}
        <Icon name="chevronRight" size="sm" className={styles.chevron} />
      </button>
    </li>
  )
}

export default memo(ProjectListItem)
