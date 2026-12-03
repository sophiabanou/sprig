import { memo, useId } from 'react'
import styles from './SettingsSection.module.css'

/* With sectionId, a link such as #/settings/<sectionId> lands on this section's heading */
function SettingsSection({ title = '', sectionId = '', headingRef = null, children = null } = {}) {
  const headingId = useId()

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <div data-reveal="list-heading">
        <h2
          ref={headingRef}
          id={headingId}
          className={`${styles.heading} textHeadingBold`}
          tabIndex={headingRef || sectionId ? -1 : undefined}
          data-route-section={sectionId || undefined}
        >
          {title}
        </h2>
      </div>
      <div data-reveal="list-body">{children}</div>
    </section>
  )
}

export default memo(SettingsSection)
