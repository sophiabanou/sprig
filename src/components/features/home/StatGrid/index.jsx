import { memo, useId } from 'react'
import { useHabitStats } from '../../../../hooks/useHabitStats'
import { useTaskStats } from '../../../../hooks/useTaskStats'
import { useWishStats } from '../../../../hooks/useWishStats'
import { useWorkStats } from '../../../../hooks/useWorkStats'
import { ROUTES } from '../../../../hooks/useRoute'
import StatTile from '../StatTile'
import styles from './StatGrid.module.css'

function StatGrid() {
  const headingId = useId()
  const habitStats = useHabitStats()
  const taskStats = useTaskStats()
  const workStats = useWorkStats()
  const wishStats = useWishStats()

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div data-reveal="list-heading">
        <h2 id={headingId} className="textHeadingBold">
          At a glance
        </h2>
      </div>
      <div data-reveal="list-body">
        <ul className={styles.grid}>
          <StatTile
            title="Habits"
            href={`#/${ROUTES.HABITS}`}
            icon="sprout"
            tone="peach"
            stats={habitStats}
            emptyText="No habits yet. Plant your first one."
          />
          <StatTile
            title="Tasks"
            href={`#/${ROUTES.TASKS}`}
            icon="list"
            tone="sky"
            stats={taskStats}
            emptyText="No tasks yet. Your plate is clear."
          />
          <StatTile
            title="Work"
            href={`#/${ROUTES.WORK}`}
            icon="laptop"
            tone="mint"
            stats={workStats}
            emptyText="No projects yet. Start one to track your hours."
          />
          <StatTile
            title="Wishlist"
            href={`#/${ROUTES.WISHLIST}`}
            icon="gift"
            tone="lilac"
            stats={wishStats}
            emptyText="No wishes yet. Save something you would love."
          />
        </ul>
      </div>
    </section>
  )
}

export default memo(StatGrid)
