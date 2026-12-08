import { useSyncExternalStore } from 'react'
import { parseHash } from '../utils/route'

export const ROUTES = {
  HOME: 'home',
  HABITS: 'habits',
  TASKS: 'tasks',
  WORK: 'work',
  WISHLIST: 'wishlist',
  SETTINGS: 'settings',
}

const ROUTE_VALUES = Object.values(ROUTES)

function subscribe(callback) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

/* Hash routes keep GitHub Pages working without a server fallback. A second part, as in #/settings/categories, names a section of the page. */
function getSnapshot() {
  const { route } = parseHash(window.location.hash)
  return ROUTE_VALUES.includes(route) ? route : ROUTES.HOME
}

export function useRoute() {
  return useSyncExternalStore(subscribe, getSnapshot)
}
