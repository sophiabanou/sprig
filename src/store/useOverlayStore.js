import { create } from 'zustand'

/*
  How many overlays (drawers and sheets) are open. Decorative loops pause while any is open, since the scrim
  hides them anyway and repainting them under it would cost the overlay's entrance frames.
*/
export const useOverlayStore = create((set) => ({
  openCount: 0,

  openOverlay: () => set((state) => ({ openCount: state.openCount + 1 })),

  closeOverlay: () => set((state) => ({ openCount: Math.max(0, state.openCount - 1) })),
}))
