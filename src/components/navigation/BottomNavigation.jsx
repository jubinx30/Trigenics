import { BookOpen, Home, ShoppingCart, User, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { cn } from '../../utils/cn'

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home, end: true },
  { to: '/learning', label: 'Learning', icon: BookOpen },
  { to: '/community', label: 'Community', icon: Users },
  { to: '/store', label: 'Store', icon: ShoppingCart },
  { to: '/profile', label: 'Profile', icon: User },
]

/**
 * Floating pill bottom navigation bar with active capsule highlight.
 */
export function BottomNavigation({ className }) {
  return (
    <div
      className={cn(
        'fixed inset-x-0 bottom-3 z-40 px-3 pb-[env(safe-area-inset-bottom)] pointer-events-none',
        className,
      )}
    >
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto grid h-16 max-w-md grid-cols-5 items-center gap-0.5 rounded-full border border-[#E2E8F0]/90 bg-white/95 p-1.5 backdrop-blur-lg shadow-[0_8px_28px_rgba(23,63,112,0.14)]"
      >
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              cn(
                'flex h-full flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[10px] font-medium transition-all duration-200',
                isActive
                  ? 'bg-light-blue text-primary font-semibold'
                  : 'text-secondary hover:text-main hover:bg-app-bg/60',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className="h-[18px] w-[18px]"
                  strokeWidth={isActive ? 2.3 : 1.9}
                />
                <span className="leading-none">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
