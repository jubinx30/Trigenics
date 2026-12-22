import { Outlet } from 'react-router-dom'
import { BottomNavigation } from '../navigation/BottomNavigation'

/**
 * Responsive mobile-first application shell with persistent bottom navigation.
 */
export function AppLayout() {
  return (
    <div className="min-h-full bg-app-bg text-main flex flex-1 flex-col">
      <div className="flex-1 pb-24">
        <Outlet />
      </div>
      <BottomNavigation />
    </div>
  )
}
