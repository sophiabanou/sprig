import { useCallback } from 'react'
import { useAnnouncerStore } from '../store/useAnnouncerStore'
import { useToastStore } from '../store/useToastStore'
import { useWishStore } from '../store/useWishStore'

/*
  Moves a wish between Wanted and Got it. The row leaves the tab it was in, so a toast offers to undo it,
  and focus goes to the toast and then to the page heading, as when deleting.
*/
export function useWishBought({ headingRef = null } = {}) {
  const toggleBought = useWishStore((state) => state.toggleBought)
  const announce = useAnnouncerStore((state) => state.announce)
  const showToast = useToastStore((state) => state.showToast)

  const handleToggleBought = useCallback(
    ({ id = '', title = '', isBought = false } = {}) => {
      toggleBought(id)
      const message = isBought ? `Back on your wishlist: ${title}` : `Got it: ${title}`
      announce(message)
      showToast({
        message,
        actionLabel: 'Undo',
        returnFocus: headingRef?.current ?? null,
        onAction: () => {
          toggleBought(id)
          announce(isBought ? `Moved back to Got it: ${title}` : `Back on your wishlist: ${title}`)
        },
      })
    },
    [toggleBought, announce, showToast, headingRef],
  )

  return handleToggleBought
}
