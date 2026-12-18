import { memo } from 'react'
import styles from './FormFooter.module.css'

/* The actions at the end of a drawer form. They stay pinned to the bottom of the drawer while the fields scroll under them. */
function FormFooter({ children = null } = {}) {
  return <div className={styles.footer}>{children}</div>
}

export default memo(FormFooter)
