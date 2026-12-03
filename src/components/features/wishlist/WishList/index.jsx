import { memo, useId } from 'react'
import { describeWishes } from '../../../../utils/wishes'
import ListCard from '../../../ui/ListCard'
import ListHeader from '../../../ui/ListHeader'
import VisuallyHidden from '../../../ui/VisuallyHidden'
import WishGroup from '../WishGroup'
import styles from './WishList.module.css'

/* One list heading over the wishes, split into a small group per category */
/* hint explains what the row checkboxes do, read as their description */
function WishList({ title = '', illustration = '', hint = '', wishes = [], groups = [], emptyTitle = '', emptyText = '', onToggleBought, onEdit, onDelete } = {}) {
  const headingId = useId()
  const hintId = useId()

  if (wishes.length === 0) {
    return <ListCard title={title} illustration={illustration} tone="lilac" emptyTitle={emptyTitle} emptyText={emptyText} isEmpty />
  }

  return (
    <section className={`${styles.list} toneLilac`} aria-labelledby={headingId}>
      <ListHeader id={headingId} title={title} illustration={illustration} meta={describeWishes(wishes)} />
      <VisuallyHidden id={hintId}>{hint}</VisuallyHidden>
      <div className={styles.groups} data-reveal="list-body">
        {groups.map((group) => (
          <WishGroup
            key={group.category.id ?? 'other'}
            listKey={title}
            hintId={hintId}
            category={group.category}
            wishes={group.wishes}
            onToggleBought={onToggleBought}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  )
}

export default memo(WishList)
