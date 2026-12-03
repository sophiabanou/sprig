import { memo } from 'react'
import { useLiftHover } from '../../../hooks/useLiftHover'
import styles from './Button.module.css'

/* With href it renders a link to another page of the app, styled the same */
function Button({
  children = null,
  href = '',
  variant = 'primary',
  size = 'md',
  type = 'button',
  onClick,
  popoverTarget,
  ariaDescribedBy,
  hasLift = true,
  className = '',
} = {}) {
  const { buttonRef, faceRef, shadowRef } = useLiftHover(!hasLift)

  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${hasLift ? '' : styles.flat} textButton ${className}`
  const face = (
    <>
      <span ref={shadowRef} className={styles.shadow} aria-hidden="true" />
      <span ref={faceRef} className={styles.face}>
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <a ref={buttonRef} href={href} className={classes}>
        {face}
      </a>
    )
  }

  return (
    <button
      ref={buttonRef}
      type={type}
      className={classes}
      onClick={onClick}
      popoverTarget={popoverTarget}
      aria-describedby={ariaDescribedBy}
    >
      {face}
    </button>
  )
}

export default memo(Button)
