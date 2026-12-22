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
        className="pointer-events-auto mx-auto grid h-16 max-w-md grid-cols-5 items-center gap-0.5 rounded-full border border-white/60 bg-[#7DD3FC]/30 p-1.5 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_12px_30px_rgba(37,139,201,0.18),inset_0_1px_0_rgba(255,255,255,0.7)]"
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
                  ? 'bg-[#258BC9]/85 text-white font-semibold shadow-xs'
                  : 'text-[#173F70] hover:bg-white/30',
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
