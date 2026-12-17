import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const HABIT_LAYOUT = {
  RINGS: 'rings',
  SIMPLE: 'simple',
}

export const MOTION = {
  FULL: 'full',
  SUBTLE: 'subtle',
  REDUCED: 'reduced',
}

export const useSettingsStore = create(
  persist(
    (set) => ({
      habitLayout: HABIT_LAYOUT.RINGS,
      motion: MOTION.FULL,
      isCompletedShown: true,
      setHabitLayout: (habitLayout) => set({ habitLayout }),
      setMotion: (motion) => set({ motion }),
      toggleCompletedShown: () => set((state) => ({ isCompletedShown: !state.isCompletedShown })),
    }),
    { name: 'todo-settings', version: 1 },
  ),
)
