import { useEffect } from 'react'
import { useSettingsStore } from '../store/useSettingsStore'

export function useApplyMotion() {
  const motion = useSettingsStore((state) => state.motion)

  useEffect(() => {
    document.documentElement.dataset.motion = motion
  }, [motion])
}
