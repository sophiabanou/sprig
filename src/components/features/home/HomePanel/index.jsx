import { memo } from 'react'
import { usePanelReveal } from '../../../../hooks/usePanelReveal'
import HomeHero from '../HomeHero'
import StatGrid from '../StatGrid'

function HomePanel() {
  const panelRef = usePanelReveal('home')

  return (
    <>
      <HomeHero />
      <div ref={panelRef}>
        <StatGrid />
      </div>
    </>
  )
}

export default memo(HomePanel)
