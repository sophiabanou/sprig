import { memo } from 'react'
import { useDayPart } from '../../../../hooks/useDayPart'
import { useHeaderReveal } from '../../../../hooks/useHeaderReveal'
import { useToday } from '../../../../hooks/useToday'
import { useTodaySummary } from '../../../../hooks/useTodaySummary'
import { formatFullDate } from '../../../../utils/dates'
import SplitText from '../../../ui/SplitText'
import VisuallyHidden from '../../../ui/VisuallyHidden'
import styles from './HomeHero.module.css'

/* A lemon banner with the date, a greeting for the time of day and what is left today */
function HomeHero() {
  const dayPart = useDayPart()
  const today = useToday()
  const summary = useTodaySummary()
  const greeting = `Good ${dayPart}`
  const headerRef = useHeaderReveal(greeting)

  return (
    <header ref={headerRef} className={`${styles.hero} toneLemon`}>
      <p className={`${styles.date} textLabel`} data-reveal="subtitle">
        {formatFullDate(today)}
      </p>
      <h1 className={`${styles.title} textDisplay`} tabIndex={-1}>
        <VisuallyHidden>{greeting}</VisuallyHidden>
        <SplitText text={greeting} />
      </h1>
      <p className={`${styles.summary} textSubtitle`} data-reveal="action">
        {summary}
      </p>
    </header>
  )
}

export default memo(HomeHero)
