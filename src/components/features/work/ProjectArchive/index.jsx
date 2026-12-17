import { memo, useCallback, useId, useState } from 'react'
import { useChevronTurn } from '../../../../hooks/useChevronTurn'
import FieldReveal from '../../../ui/FieldReveal'
import Icon from '../../../ui/Icon'
import ProjectListItem from '../ProjectListItem'
import styles from './ProjectArchive.module.css'

/* Archived projects, folded away under a toggle. A search with archived matches unfolds them. */
function ProjectArchive({ projects = [], selectedId = null, isSearching = false, onSelect } = {}) {
  const listId = useId()
  const [isExpanded, setIsExpanded] = useState(false)
  const isShown = isExpanded || isSearching
  const chevronRef = useChevronTurn(isShown)

  const handleToggle = useCallback(() => setIsExpanded((value) => !value), [])

  if (projects.length === 0) return null

  return (
    <div className={styles.archive}>
      <button
        type="button"
        className={`${styles.toggle} textLabel`}
        aria-expanded={isShown}
        aria-controls={listId}
        onClick={handleToggle}
      >
        <span className={styles.label}>Archived</span>
        <span className={styles.count}>{projects.length}</span>
        <span ref={chevronRef} className={styles.chevron}>
          <Icon name="chevronRight" size="sm" />
        </span>
      </button>
      <FieldReveal isVisible={isShown} isInteraction>
        <ul id={listId} className={styles.list} aria-label="Archived projects">
          {projects.map((project) => (
            <ProjectListItem key={project.id} project={project} isSelected={project.id === selectedId} onSelect={onSelect} />
          ))}
        </ul>
      </FieldReveal>
    </div>
  )
}

export default memo(ProjectArchive)
