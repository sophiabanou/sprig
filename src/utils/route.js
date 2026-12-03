/* Splits a hash like #/settings/categories into its route and the section of the page it points to */
export function parseHash(hash = '') {
  const [route = '', section = ''] = hash.replace(/^#\/?/, '').split('/')
  return { route, section }
}

export function getRouteSection() {
  return parseHash(window.location.hash).section
}

export const ROUTE_SECTIONS = {
  WISH_CATEGORIES: 'categories',
}
