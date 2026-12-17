import { useEffect, useState } from 'react'
import { getDayPart, msUntilNextHour } from '../utils/dates'

/* Morning, afternoon or evening, checked again at the top of every hour while the app is open */
export function useDayPart() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timeoutId = setTimeout(() => setNow(new Date()), msUntilNextHour(now) + 1000)
    return () => clearTimeout(timeoutId)
  }, [now])

  return getDayPart(now)
}
