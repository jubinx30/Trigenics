import { ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { cn } from '../../utils/cn'

/**
 * Unified top application header supporting both main-tab branded headers and subpage back headers.
 */
export function PageHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  showBrand = false,
  rightAction,
  className,
}) {
  const navigate = useNavigate()

  const handleBack = () => {
    if (onBack) {
      onBack()
    } else {
      navigate(-1)
    }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-30 border-b border-[#EDF2F7] bg-white/95 backdrop-blur-md',
        className,
      )}
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2.5 px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          {showBack && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="-ml-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}

          {showBrand && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-xs">
              <span className="text-xs font-extrabold tracking-tight">T</span>
            </div>
          )}

          <div className="min-w-0">
            {showBrand ? (
              <>
                <p className="text-[10px] font-extrabold tracking-wider text-primary uppercase leading-tight">
                  TRIGENICS<sup className="text-[8px]">®</sup>
                </p>
                <h1 className="truncate text-[15px] font-bold text-main leading-tight">
                  {title || 'Academy'}
                </h1>
              </>
            ) : (
              <>
                <h1 className="truncate text-[15px] font-bold text-main leading-tight">
                  {title}
                </h1>
                {subtitle && (
                  <p className="truncate text-[11px] text-secondary leading-tight">
                    {subtitle}
                  </p>
                )}
              </>
            )}
          </div>
        </div>

        {rightAction && (
          <div className="flex shrink-0 items-center gap-1.5">{rightAction}</div>
        )}
      </div>
    </header>
  )
}
