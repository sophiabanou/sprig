import { memo } from 'react'
import styles from './VisuallyHidden.module.css'

function VisuallyHidden({ id, role, children = null } = {}) {
  return (
    <span id={id} role={role} className={styles.visuallyHidden}>
      {children}
    </span>
  )
}

export default memo(VisuallyHidden)
