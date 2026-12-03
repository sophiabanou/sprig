import { memo, useId } from 'react'
import { MOTION, useSettingsStore } from '../../../../store/useSettingsStore'
import SegmentedControl from '../../../ui/SegmentedControl'
import SettingCard from '../SettingCard'

const MOTION_OPTIONS = [
  { value: MOTION.FULL, label: 'On' },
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
      description="Turn off movement like sliding lists, typing text and confetti. If your device is set to reduce motion, animations stay off."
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
