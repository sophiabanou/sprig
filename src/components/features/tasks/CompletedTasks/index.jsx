import { memo, useId } from 'react'
import { useChevronTurn } from '../../../../hooks/useChevronTurn'
import { useSettingsStore } from '../../../../store/useSettingsStore'
import FieldReveal from '../../../ui/FieldReveal'
import Icon from '../../../ui/Icon'
import styles from './CompletedTasks.module.css'

/* Done tasks under the open ones, folded away under a toggle that is remembered across pages and visits */
function CompletedTasks({ count = 0, toggleRef = null, children = null } = {}) {
  const listId = useId()
  const isShown = useSettingsStore((state) => state.isCompletedShown)
  const toggleCompletedShown = useSettingsStore((state) => state.toggleCompletedShown)
  const chevronRef = useChevronTurn(isShown)

  if (count === 0) return null

  return (
    <section className={styles.completed} data-reveal="list-footer">
      <button
        ref={toggleRef}
        type="button"
        className={`${styles.toggle} textLabel`}
        aria-expanded={isShown}
        aria-controls={listId}
        onClick={toggleCompletedShown}
      >
        <span ref={chevronRef} className={styles.chevron}>
          <Icon name="chevronRight" size="sm" />
        </span>
        <span>Completed</span>
        <span>{count}</span>
      </button>
      <FieldReveal isVisible={isShown} isInteraction>
        <div id={listId}>{children}</div>
      </FieldReveal>
    </section>
  )
}

export default memo(CompletedTasks)
