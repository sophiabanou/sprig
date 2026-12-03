import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const HABIT_LAYOUT = {
  RINGS: 'rings',
  SIMPLE: 'simple',
}

export const MOTION = {
  FULL: 'full',
  REDUCED: 'reduced',
}

export const useSettingsStore = create(
  persist(
    (set) => ({
      habitLayout: HABIT_LAYOUT.RINGS,
      motion: MOTION.FULL,
      setHabitLayout: (habitLayout) => set({ habitLayout }),
      setMotion: (motion) => set({ motion }),
    }),
    { name: 'todo-settings', version: 1 },
  ),
)
