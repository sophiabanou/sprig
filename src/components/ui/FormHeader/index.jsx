import { memo } from 'react'
import styles from './FormHeader.module.css'

/* The title of a drawer form with its action, such as the close button. It stays pinned to the top of the drawer while the fields scroll under it. */
function FormHeader({ id, title = '', action = null } = {}) {
  return (
    <div className={styles.header}>
      <h2 id={id} className={`${styles.title} textHeadingBold`}>
        {title}
      </h2>
      {action}
    </div>
  )
}

export default memo(FormHeader)
