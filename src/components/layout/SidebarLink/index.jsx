import { memo } from 'react'
import { getToneClass } from '../../../utils/tones'
import Icon from '../../ui/Icon'
import styles from './SidebarLink.module.css'

/* A tab shows its icon only on phones, stacked over its label. A link with an icon that is not a tab shrinks to an icon button there. */
function SidebarLink({ route = '', label = '', tone = 'lilac', icon = '', isTab = false, isActive = false } = {}) {
  const variantClass = isTab ? styles.tab : icon ? styles.iconLink : ''

  return (
    <li>
      <a
        href={`#/${route}`}
        className={`${styles.link} ${variantClass} ${getToneClass(tone)} textButton`}
        aria-current={isActive ? 'page' : undefined}
      >
        {icon && <Icon name={icon} size={isTab ? 'md' : 'sm'} className={isTab ? styles.tabIcon : ''} />}
        <span className={styles.label}>{label}</span>
      </a>
    </li>
  )
}

export default memo(SidebarLink)
