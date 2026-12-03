import { memo, useCallback, useId, useState } from 'react'
import { useRowExit } from '../../../../hooks/useRowExit'
import { formatPrice } from '../../../../utils/wishes'
import Checkbox from '../../../ui/Checkbox'
import IconButton from '../../../ui/IconButton'
import styles from './WishRow.module.css'

/* Checking the box ticks it first, then the row leaves for the other tab */
function WishRow({ wish = {}, exitRef = null, hintId = '', onToggleBought, onEdit, onDelete } = {}) {
  const { title, link = '', price = null, note = '', isBought = false } = wish
  const inputId = useId()
  const [isChecked, setIsChecked] = useState(isBought)
  const { rowRef, exit } = useRowExit(exitRef)

  const handleToggle = useCallback(() => {
    setIsChecked(!isBought)
    exit(() => onToggleBought?.(wish))
  }, [wish, isBought, onToggleBought, exit])

  const handleEdit = useCallback(() => onEdit?.(wish), [wish, onEdit])
  const handleDelete = useCallback(() => exit(() => onDelete?.(wish)), [wish, onDelete, exit])

  return (
    <li ref={rowRef} className={styles.row} data-reveal="item">
      <div className={styles.checkbox}>
        <Checkbox id={inputId} isChecked={isChecked} onChange={handleToggle} describedBy={hintId || undefined} />
      </div>
      <div className={styles.text}>
        <div className={styles.titleLine}>
          <label htmlFor={inputId} className={`${styles.title} textButton`}>
            {title}
          </label>
          {price !== null && <span className={`${styles.price} textTag`}>{formatPrice(price)}</span>}
        </div>
        {note && <p className={`${styles.note} textCaption`}>{note}</p>}
      </div>
      <div className={styles.actions}>
        {link && <IconButton label={`Open link for ${title}, opens in a new tab`} icon="link" href={link} />}
        <IconButton label={`Edit ${title}`} icon="pencil" onClick={handleEdit} />
        <IconButton label={`Delete ${title}`} icon="trash" onClick={handleDelete} />
      </div>
    </li>
  )
}

export default memo(WishRow)
