import { useLayoutEffect, useRef } from 'react'
import { getRouteSection } from '../utils/route'

/*
  Moves focus to the page heading after navigation, but not on the first load.
  A link to a section of a page, such as #/settings/categories, scrolls that section's heading to the top
  and focuses it instead, even on the first load. It runs before paint so the page never shows at the top first.
*/
export function useRouteFocus(route = '') {
  const containerRef = useRef(null)
  const isFirstRunRef = useRef(true)

  useLayoutEffect(() => {
    const isFirstRun = isFirstRunRef.current
    isFirstRunRef.current = false
    const container = containerRef.current
    const section = getRouteSection()
    const sectionHeading = section ? container?.querySelector(`[data-route-section="${section}"]`) : null

    if (sectionHeading) {
      sectionHeading.focus({ preventScroll: true })
      sectionHeading.scrollIntoView({ block: 'start' })
      return
    }
    if (!isFirstRun) container?.querySelector('h1')?.focus()
  }, [route])

  return containerRef
}
