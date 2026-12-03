import { useMemo } from 'react'
import { useWishStore } from '../store/useWishStore'
import { OTHER_CATEGORY } from '../utils/wishes'

/*
  The wanted or bought wishes, grouped by category in the order of the categories, with Other last.
  Categories with no wishes are left out. Wishes keep the order they were added in.
*/
export function useWishGroups(isBought = false) {
  const wishes = useWishStore((state) => state.wishes)
  const categories = useWishStore((state) => state.categories)

  return useMemo(() => {
    const shownWishes = wishes.filter((wish) => wish.isBought === isBought)
    const knownIds = new Set(categories.map((category) => category.id))
    const groups = [...categories, OTHER_CATEGORY]
      .map((category) => ({
        category,
        wishes: shownWishes.filter((wish) =>
          category.id === null ? !knownIds.has(wish.categoryId) : wish.categoryId === category.id,
        ),
      }))
      .filter((group) => group.wishes.length > 0)

    return { wishes: shownWishes, groups }
  }, [wishes, categories, isBought])
}
