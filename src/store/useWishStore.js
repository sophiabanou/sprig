import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/* Icons a category can use */
export const WISH_ICONS = [
  'gift',
  'shirt',
  'laptop',
  'lamp',
  'sparkle',
  'book',
  'gamepad',
  'camera',
  'music',
  'film',
  'phone',
  'bike',
  'dumbbell',
  'coffee',
  'heart',
  'star',
  'cat',
  'leaf',
  'pencil',
]

export const DEFAULT_CATEGORIES = [
  { id: 'clothes', name: 'Clothes', icon: 'shirt', tone: 'rose', isDefault: true },
  { id: 'books', name: 'Books', icon: 'book', tone: 'sky', isDefault: true },
  { id: 'tech', name: 'Tech', icon: 'laptop', tone: 'lilac', isDefault: true },
  { id: 'home', name: 'Home', icon: 'lamp', tone: 'lemon', isDefault: true },
  { id: 'beauty', name: 'Beauty', icon: 'sparkle', tone: 'peach', isDefault: true },
  { id: 'games', name: 'Games', icon: 'gamepad', tone: 'mint', isDefault: true },
  { id: 'hobbies', name: 'Hobbies', icon: 'camera', tone: 'sky', isDefault: true },
]

const DEFAULT_TONES = Object.fromEntries(DEFAULT_CATEGORIES.map((category) => [category.id, category.tone]))

/* Version 2 gives every category a tone. Preset ones get their own, and ones made before it get lilac. */
function migrate(persisted = {}, version = 0) {
  if (version >= 2) return persisted
  const categories = (persisted.categories ?? DEFAULT_CATEGORIES).map((category) => ({
    tone: DEFAULT_TONES[category.id] ?? 'lilac',
    ...category,
  }))
  return { ...persisted, categories }
}

/* A wish with no categoryId shows under Other. Prices are in euro, or null when not set. */
export const useWishStore = create(
  persist(
    (set, get) => ({
      wishes: [],
      categories: DEFAULT_CATEGORIES,

      addWish: ({ title = '', link = '', price = null, note = '', categoryId = null } = {}) => {
        const trimmedTitle = title.trim()
        if (!trimmedTitle) return null

        const wish = {
          id: crypto.randomUUID(),
          title: trimmedTitle,
          link: link.trim(),
          price,
          note: note.trim(),
          categoryId,
          isBought: false,
          createdAt: Date.now(),
          boughtAt: null,
        }
        set((state) => ({ wishes: [...state.wishes, wish] }))
        return wish.id
      },

      updateWish: (id, changes = {}) =>
        set((state) => ({
          wishes: state.wishes.map((wish) => (wish.id === id ? { ...wish, ...changes } : wish)),
        })),

      toggleBought: (id) =>
        set((state) => ({
          wishes: state.wishes.map((wish) =>
            wish.id === id
              ? { ...wish, isBought: !wish.isBought, boughtAt: wish.isBought ? null : Date.now() }
              : wish,
          ),
        })),

      /* Returns a snapshot of the wish and its place, so restoreWish can undo the removal */
      removeWish: (id) => {
        const { wishes } = get()
        const index = wishes.findIndex((wish) => wish.id === id)
        if (index === -1) return null

        set({ wishes: wishes.filter((wish) => wish.id !== id) })
        return { wish: wishes[index], index }
      },

      restoreWish: ({ wish = null, index = 0 } = {}) =>
        set((state) => {
          if (!wish || state.wishes.some((item) => item.id === wish.id)) return state
          const wishes = [...state.wishes]
          wishes.splice(Math.min(index, wishes.length), 0, wish)
          return { wishes }
        }),

      addCategory: ({ name = '', icon = WISH_ICONS[0], tone = 'lilac' } = {}) => {
        const trimmedName = name.trim()
        if (!trimmedName) return null

        const category = { id: crypto.randomUUID(), name: trimmedName, icon, tone, isDefault: false }
        set((state) => ({ categories: [...state.categories, category] }))
        return category.id
      },

      updateCategory: (id, changes = {}) =>
        set((state) => ({
          categories: state.categories.map((category) => (category.id === id ? { ...category, ...changes } : category)),
        })),

      /*
        Wishes in a removed category move to Other. Returns a snapshot of the category, its place and its wishes,
        so restoreCategory can undo the removal.
      */
      removeCategory: (id) => {
        const { categories, wishes } = get()
        const index = categories.findIndex((category) => category.id === id)
        if (index === -1) return null

        const wishIds = wishes.filter((wish) => wish.categoryId === id).map((wish) => wish.id)
        set({
          categories: categories.filter((category) => category.id !== id),
          wishes: wishes.map((wish) => (wish.categoryId === id ? { ...wish, categoryId: null } : wish)),
        })
        return { category: categories[index], index, wishIds }
      },

      /* Wishes that were moved to another category since the removal stay where they are */
      restoreCategory: ({ category = null, index = 0, wishIds = [] } = {}) =>
        set((state) => {
          if (!category || state.categories.some((item) => item.id === category.id)) return state
          const categories = [...state.categories]
          categories.splice(Math.min(index, categories.length), 0, category)
          const movedIds = new Set(wishIds)
          const wishes = state.wishes.map((wish) =>
            movedIds.has(wish.id) && wish.categoryId === null ? { ...wish, categoryId: category.id } : wish,
          )
          return { categories, wishes }
        }),
    }),
    { name: 'todo-wishes', version: 2, migrate },
  ),
)
