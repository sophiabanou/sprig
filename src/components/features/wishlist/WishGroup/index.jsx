import { memo, useId, useMemo, useRef } from 'react'
import { useListEntrance } from '../../../../hooks/useListEntrance'
import { getToneClass } from '../../../../utils/tones'
import { countWishes } from '../../../../utils/wishes'
import Icon from '../../../ui/Icon'
import WishRow from '../WishRow'
import styles from './WishGroup.module.css'

/* listKey names the tab, so switching tabs is left to the panel reveal and only wishes added in place animate */
/* The last wish of a group takes the whole group with it when it leaves, heading included */
function WishGroup({ category = {}, listKey = '', wishes = [], hintId = '', onToggleBought, onEdit, onDelete } = {}) {
  const headingId = useId()
  const groupRef = useRef(null)
  const keys = useMemo(() => wishes.map((wish) => wish.id), [wishes])
  const listRef = useListEntrance(keys, listKey)

  return (
    <section ref={groupRef} className={`${styles.group} ${getToneClass(category.tone)}`} aria-labelledby={headingId}>
      <h3 id={headingId} className={`${styles.heading} textButton`} data-reveal="item">
        <span className={styles.badge}>
          <Icon name={category.icon} size="sm" />
        </span>
        {category.name}
        <span className={`${styles.count} textCaption`}>{countWishes(wishes.length)}</span>
      </h3>
      <ul ref={listRef} className={styles.list}>
        {wishes.map((wish) => (
          <WishRow
            key={wish.id}
            wish={wish}
            exitRef={wishes.length === 1 ? groupRef : null}
            hintId={hintId}
            onToggleBought={onToggleBought}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </section>
  )
}

export default memo(WishGroup)
