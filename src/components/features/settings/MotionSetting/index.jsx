import { memo, useId } from 'react'
import { MOTION, useSettingsStore } from '../../../../store/useSettingsStore'
import SegmentedControl from '../../../ui/SegmentedControl'
import SettingCard from '../SettingCard'

const MOTION_OPTIONS = [
  { value: MOTION.FULL, label: 'Full' },
  { value: MOTION.SUBTLE, label: 'Subtle' },
  { value: MOTION.REDUCED, label: 'Off' },
]

const TITLE = 'Animations'

function MotionSetting() {
  const motion = useSettingsStore((state) => state.motion)
  const setMotion = useSettingsStore((state) => state.setMotion)
  const descriptionId = useId()

  return (
    <SettingCard
      title={TITLE}
      description="Subtle keeps only hover effects, opening menus, panels and folded lists, habit rings filling, and confetti. Off removes movement entirely. If your device is set to reduce motion, animations stay off."
      descriptionId={descriptionId}
      control={
        <SegmentedControl
          legend={TITLE}
          isLegendHidden
          describedBy={descriptionId}
          name="motion"
          options={MOTION_OPTIONS}
          value={motion}
          onChange={setMotion}
        />
      }
    />
  )
}

export default memo(MotionSetting)
