import { memo } from 'react'
import { ROUTES } from '../../../hooks/useRoute'
import { usePreviousValue } from '../../../hooks/usePreviousValue'
import { useSlidingIndicator } from '../../../hooks/useSlidingIndicator'
import { getToneClass } from '../../../utils/tones'
import Brand from '../Brand'
import SidebarLink from '../SidebarLink'
import styles from './Sidebar.module.css'

/* The pages turn into bottom tabs on phones, where their icons show */
const NAV_ITEMS = [
  { route: ROUTES.HABITS, label: 'Habits', tone: 'peach', icon: 'sprout', isTab: true },
  { route: ROUTES.TASKS, label: 'Tasks', tone: 'sky', icon: 'list', isTab: true },
  { route: ROUTES.WORK, label: 'Work', tone: 'mint', icon: 'laptop', isTab: true },
]

const SECONDARY_ITEMS = [{ route: ROUTES.SETTINGS, label: 'Settings', tone: 'neutral', icon: 'sliders' }]

const INDICATOR_OPTIONS = {
  itemSelector: '[data-indicator-list] a',
  activeSelector: '[data-indicator-list] [aria-current="page"]',
}

function Sidebar({ route = ROUTES.HOME } = {}) {
  const { listRef, indicatorRef } = useSlidingIndicator(route, INDICATOR_OPTIONS)
  const previousRoute = usePreviousValue(route)
  const activeTone = NAV_ITEMS.find((item) => item.route === route)?.tone ?? 'lilac'
  const previousTone = NAV_ITEMS.find((item) => item.route === previousRoute)?.tone ?? activeTone

  return (
    <aside className={styles.sidebar}>
      <Brand isActive={route === ROUTES.HOME} className={styles.brand} />
      <nav ref={listRef} aria-label="Main" className={styles.nav}>
        <ul className={styles.list} data-indicator-list>
          {NAV_ITEMS.map((item) => (
            <SidebarLink key={item.route} {...item} isActive={item.route === route} />
          ))}
        </ul>
        <span ref={indicatorRef} className={`${styles.indicator} ${getToneClass(activeTone)}`} aria-hidden="true">
          <span className={`${styles.indicatorFade} ${getToneClass(previousTone)}`} data-indicator-fade />
        </span>
      </nav>
      <ul className={`${styles.list} ${styles.secondary}`}>
        {SECONDARY_ITEMS.map((item) => (
          <SidebarLink key={item.route} {...item} isActive={item.route === route} />
        ))}
      </ul>
    </aside>
  )
}

export default memo(Sidebar)
