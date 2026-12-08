import AppShell from './components/layout/AppShell'
import LiveRegion from './components/layout/LiveRegion'
import Toast from './components/layout/Toast'
import HomePanel from './components/features/home/HomePanel'
import HabitsPanel from './components/features/habits/HabitsPanel'
import TasksPanel from './components/features/tasks/TasksPanel'
import WorkPanel from './components/features/work/WorkPanel'
import WishlistPanel from './components/features/wishlist/WishlistPanel'
import SettingsPanel from './components/features/settings/SettingsPanel'
import { useApplyMotion } from './hooks/useApplyMotion'
import { useApplyTheme } from './hooks/useApplyTheme'
import { ROUTES, useRoute } from './hooks/useRoute'
import { useRouteFocus } from './hooks/useRouteFocus'

const PANELS = {
  [ROUTES.HOME]: HomePanel,
  [ROUTES.HABITS]: HabitsPanel,
  [ROUTES.TASKS]: TasksPanel,
  [ROUTES.WORK]: WorkPanel,
  [ROUTES.WISHLIST]: WishlistPanel,
  [ROUTES.SETTINGS]: SettingsPanel,
}

const FULL_HEIGHT_ROUTES = [ROUTES.WORK]

export default function App() {
  useApplyTheme()
  useApplyMotion()
  const route = useRoute()
  const mainRef = useRouteFocus(route)
  const Panel = PANELS[route] ?? HomePanel

  return (
    <>
      <AppShell route={route} mainRef={mainRef} isFullHeight={FULL_HEIGHT_ROUTES.includes(route)}>
        <Panel />
      </AppShell>
      <Toast />
      <LiveRegion />
    </>
  )
}
