import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../utils/cn'

/**
 * Mobile-first container for authentication and onboarding screens.
 */
export function AuthLayout({
  children,
  title,
  subtitle,
  showBack = false,
  onBack,
  className,
}) {
  const navigate = useNavigate()

  return (
    <div className="min-h-full flex-1 bg-white flex flex-col overflow-hidden">
      <div
        className={cn(
          'w-full flex-1 bg-white flex flex-col',
          className,
        )}
      >
        {(showBack || title) && (
          <header className="flex items-center gap-3 px-5 pt-5 pb-2">
            {showBack && (
              <button
                type="button"
                aria-label="Go back"
                onClick={() => (onBack ? onBack() : navigate(-1))}
                className="-ml-1.5 inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}
            <div className="min-w-0">
              {title && (
                <h1 className="text-lg font-bold tracking-tight text-main">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-xs text-secondary">{subtitle}</p>
              )}
            </div>
          </header>
        )}

        <div className="flex-1 px-5 py-5 sm:px-6">{children}</div>
      </div>
    </div>
  )
}
