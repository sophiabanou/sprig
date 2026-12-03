import { memo, useCallback } from 'react'
import { useLiftHover } from '../../../hooks/useLiftHover'
import Icon from '../Icon'
import styles from './IconButton.module.css'

/*
  Uses aria-disabled instead of disabled so focus stays on the button when it becomes unavailable.
  With href it renders a link that opens in a new tab, styled the same.
*/
function IconButton({ label = '', icon = '', size = 'md', hasLift = true, href = '', onClick, isDisabled = false, isPressed } = {}) {
  const { buttonRef, faceRef, shadowRef } = useLiftHover(isDisabled || !hasLift)

  const handleClick = useCallback(() => {
    if (!isDisabled) onClick?.()
  }, [isDisabled, onClick])

  const className = `${styles.button} ${styles[size]} ${hasLift ? '' : styles.flat}`
  const face = (
    <>
      <span ref={shadowRef} className={styles.shadow} aria-hidden="true" />
      <span ref={faceRef} className={styles.face}>
        <Icon name={icon} size="sm" />
      </span>
    </>
  )

  if (href) {
    return (
      <a ref={buttonRef} href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>
        {face}
      </a>
    )
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className={className}
      aria-label={label}
      aria-disabled={isDisabled}
      aria-pressed={isPressed}
      onClick={handleClick}
    >
      {face}
    </button>
  )
}

export default memo(IconButton)
