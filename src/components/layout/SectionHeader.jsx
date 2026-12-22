import { ChevronRight } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Consistent section title with optional subtitle and trailing action link.
 */
export function SectionHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
  className,
}) {
  return (
    <div className={cn('flex items-end justify-between gap-3', className)}>
      <div className="min-w-0">
        <h2 className="text-base font-bold tracking-tight text-main sm:text-lg">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 text-xs text-secondary sm:text-sm">{subtitle}</p>
        )}
      </div>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-primary transition-colors hover:text-navy cursor-pointer sm:text-sm"
        >
          <span>{actionLabel}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
