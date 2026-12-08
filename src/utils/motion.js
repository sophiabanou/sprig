/*
  Shared entrance motion so every part of a page arrives the same way.
  Parts rise by the same distance with the same ease, small marks pop with one shared overshoot,
  and the page plays top to bottom: header, then tabs, then the list.
*/
export const ENTRANCE = {
  ease: 'power3.out',
  popEase: 'back.out(1.8)',
  duration: 0.5,
  rise: 14,
  fieldRise: 6,
  fieldDuration: 0.3,
  stagger: 0.06,
  letterStagger: 0.03,
}

export const ENTRANCE_DELAY = {
  header: 0,
  tabs: 0.2,
  panel: 0.4,
}

/* Seconds a checked task waits in place, so the strike plays before it moves to the other list */
export const TASK_MOVE_DELAY = 0.6

/* A quick fade for swapping the last row of a list with its empty state */
export const SWAP_DURATION = 0.15

/* Seconds per character when the typewriter types and erases */
export const TYPEWRITER = {
  type: 0.055,
  erase: 0.025,
}

/* Swapping one view for another: the old one slips out quickly, then the new one settles in */
export const VIEW_SWAP = {
  exit: 0.14,
  enter: 0.32,
  exitEase: 'power2.in',
  rise: 8,
  slide: 24,
}

/* A disclosure chevron turning a quarter turn as its section opens or closes */
export const CHEVRON_TURN = {
  angle: 90,
  duration: 0.3,
  ease: 'back.out(1.6)',
}
