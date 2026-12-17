import { memo, useCallback, useId } from 'react'
import { ICON_LABELS } from '../../../assets/icons/icons'
import { useChangePop } from '../../../hooks/useChangePop'
import { usePopover } from '../../../hooks/usePopover'
import { getToneClass, getToneStyle } from '../../../utils/tones'
import Button from '../Button'
import Icon from '../Icon'
import Popover from '../Popover'
import VisuallyHidden from '../VisuallyHidden'
import styles from './IconPicker.module.css'

const EMPTY_TONES = {}

/*
  Each option shows in its own tone from iconTones, or in tone when it has none.
  The chosen icon shows in tone, so it follows a color picked next to it.
  A pointer pick closes the popover. Arrow keys only move the choice, and Enter confirms it.
*/
function IconPicker({ icons = [], iconTones = EMPTY_TONES, value = '', tone = '', onChange } = {}) {
  const name = useId()
  const popoverId = useId()
  const currentId = useId()
  const { anchorRef, panelRef, close } = usePopover()
  const currentIconRef = useChangePop(value)
  const currentTone = tone || iconTones[value]

  const handleChange = useCallback((event) => onChange?.(event.target.value), [onChange])

  const handleClick = useCallback(
    (event) => {
      if (event.detail > 0) close()
    },
    [close],
  )

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key !== 'Enter') return
      event.preventDefault()
      close()
    },
    [close],
  )

  return (
    <div className={styles.field}>
      <span className={`${styles.label} textLabel`} aria-hidden="true">
        Icon
      </span>
      <div ref={anchorRef} className={`${styles.anchor} ${getToneClass(currentTone)}`} style={getToneStyle(currentTone)}>
        <Button variant="secondary" hasLift={false} popoverTarget={popoverId} ariaDescribedBy={currentId}>
          <span ref={currentIconRef} className={styles.current}>
            <Icon name={value} />
          </span>
          Choose icon
          <Icon name="chevronDown" size="sm" />
        </Button>
        <span id={currentId} hidden>
          {ICON_LABELS[value]}
        </span>
      </div>
      <Popover id={popoverId} panelRef={panelRef}>
        <fieldset className={styles.fieldset}>
          <legend>
            <VisuallyHidden>Icon</VisuallyHidden>
          </legend>
          <div className={styles.options}>
            {icons.map((icon) => (
              <label
                key={icon}
                className={`${styles.option} ${getToneClass(icon === value ? currentTone : iconTones[icon] ?? tone)}`}
                style={getToneStyle(icon === value ? currentTone : iconTones[icon] ?? tone)}
              >
                <input
                  type="radio"
                  name={name}
                  value={icon}
                  checked={icon === value}
                  onChange={handleChange}
                  onClick={handleClick}
                  onKeyDown={handleKeyDown}
                  data-popover-focus={icon === value || undefined}
                  className={styles.input}
                />
                <span className={styles.tile}>
                  <Icon name={icon} />
                </span>
                <VisuallyHidden>{ICON_LABELS[icon]}</VisuallyHidden>
              </label>
            ))}
          </div>
        </fieldset>
      </Popover>
    </div>
  )
}

export default memo(IconPicker)
