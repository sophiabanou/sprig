import { memo } from 'react'
import { ROUTES } from '../../../hooks/useRoute'
import Illustration from '../../ui/Illustration'
import VisuallyHidden from '../../ui/VisuallyHidden'
import Wordmark from '../../ui/Wordmark'
import styles from './Brand.module.css'

/* The logo doubles as the link to the home page */
function Brand({ name = 'Sprig', isActive = false, className = '' } = {}) {
  return (
    <a href={`#/${ROUTES.HOME}`} className={`${styles.brand} ${className}`} aria-current={isActive ? 'page' : undefined}>
      <Illustration name="logo" className={styles.logo} />
      <Wordmark className={styles.wordmark} />
      <VisuallyHidden>{name}</VisuallyHidden>
    </a>
  )
}

export default memo(Brand)
