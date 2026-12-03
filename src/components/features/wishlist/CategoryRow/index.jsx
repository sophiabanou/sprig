import { memo, useCallback } from 'react'
import { useRowExit } from '../../../../hooks/useRowExit'
import { getToneClass } from '../../../../utils/tones'
import { countWishes } from '../../../../utils/wishes'
import Icon from '../../../ui/Icon'
import IconButton from '../../../ui/IconButton'
import styles from './CategoryRow.module.css'

function CategoryRow({ category = {}, wishCount = 0, onEdit, onDelete } = {}) {
  const { name, icon, tone } = category
  const { rowRef, exit } = useRowExit()

  const handleEdit = useCallback(() => onEdit?.(category), [category, onEdit])
  const handleDelete = useCallback(() => exit(() => onDelete?.(category)), [category, onDelete, exit])

  return (
    <li ref={rowRef} className={`${styles.row} ${getToneClass(tone)}`}>
      <span className={styles.badge}>
        <Icon name={icon} size="sm" />
      </span>
      <div className={styles.text}>
        <p className={`${styles.name} textButton`}>{name}</p>
        <p className={`${styles.count} textCaption`}>{countWishes(wishCount)}</p>
      </div>
      <div className={styles.actions}>
        <IconButton label={`Edit ${name}`} icon="pencil" onClick={handleEdit} />
        <IconButton label={`Delete ${name}`} icon="trash" onClick={handleDelete} />
      </div>
    </li>
  )
}

export default memo(CategoryRow)
