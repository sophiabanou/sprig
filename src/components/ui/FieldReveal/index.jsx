import { memo } from 'react'
import { useFieldReveal } from '../../../hooks/useFieldReveal'
import styles from './FieldReveal.module.css'

/* Pass isInteraction for a fold the user opens, such as an accordion, so it also animates at subtle motion */
function FieldReveal({ isVisible = true, isInteraction = false, children = null } = {}) {
  const { revealRef, isRendered, isLeaving } = useFieldReveal(isVisible, { isInteraction })

  if (!isRendered) return null

  return (
    <div ref={revealRef} className={styles.reveal} inert={isLeaving}>
      {children}
    </div>
  )
}

export default memo(FieldReveal)
