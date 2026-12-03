import { useEffect, useRef } from 'react'
import { getRouteSection } from '../utils/route'

/*
  Moves focus to the page heading after navigation, but not on the first load.
  A link to a section of a page, such as #/settings/categories, focuses that section's heading instead, even on the first load.
*/
export function useRouteFocus(route = '') {
  const containerRef = useRef(null)
  const isFirstRunRef = useRef(true)

  useEffect(() => {
    const isFirstRun = isFirstRunRef.current
    isFirstRunRef.current = false
    const container = containerRef.current
    const section = getRouteSection()
    const sectionHeading = section ? container?.querySelector(`[data-route-section="${section}"]`) : null

    if (sectionHeading) {
      sectionHeading.focus()
      return
    }
    if (!isFirstRun) container?.querySelector('h1')?.focus()
  }, [route])

  return containerRef
}
