import { memo, useId } from 'react'
import { useChevronTurn } from '../../../../hooks/useChevronTurn'
import { useSettingsStore } from '../../../../store/useSettingsStore'
import FieldReveal from '../../../ui/FieldReveal'
import Icon from '../../../ui/Icon'
import ProjectTaskList from '../ProjectTaskList'
import styles from './CompletedTasks.module.css'

/* Done tasks under the open ones, folded away under a toggle that is remembered across projects and visits */
function CompletedTasks({ tasks = [], projectId = '', toggleRef = null, movingIds, onToggle, onMove, onEdit, onDelete } = {}) {
  const listId = useId()
  const isShown = useSettingsStore((state) => state.isCompletedShown)
  const toggleCompletedShown = useSettingsStore((state) => state.toggleCompletedShown)
  const chevronRef = useChevronTurn(isShown)

  if (tasks.length === 0) return null

  return (
    <section className={styles.completed}>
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
        <span>{tasks.length}</span>
      </button>
      <FieldReveal isVisible={isShown}>
        <div id={listId}>
          <ProjectTaskList
            tasks={tasks}
            projectId={projectId}
            label="Completed tasks"
            movingIds={movingIds}
            onToggle={onToggle}
            onMove={onMove}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </div>
      </FieldReveal>
    </section>
  )
}

export default memo(CompletedTasks)
