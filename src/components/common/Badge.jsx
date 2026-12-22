import { cn } from '../../utils/cn'

const VARIANT_CLASSES = {
  primary: 'bg-light-blue text-primary',
  navy: 'bg-navy text-white',
  teal: 'bg-[#E6F8F7] text-[#148F8C]',
  success: 'bg-[#DCFCE7] text-[#15803D]',
  warning: 'bg-[#FEF3C7] text-[#B45309]',
  neutral: 'bg-surface-muted text-secondary',
}

const DOT_CLASSES = {
  primary: 'bg-primary',
  navy: 'bg-white',
  teal: 'bg-teal',
  success: 'bg-[#16A34A]',
  warning: 'bg-[#D97706]',
  neutral: 'bg-secondary',
}

const SIZE_CLASSES = {
  sm: 'px-2.5 py-0.5 text-[11px]',
  md: 'px-3 py-1 text-xs',
}

/**
 * Compact status or category pill badge.
 */
export function Badge({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  className,
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold leading-none whitespace-nowrap',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className,
      )}
    >
      {dot && (
        <span
          className={cn(
            'h-1.5 w-1.5 rounded-full shrink-0',
            DOT_CLASSES[variant] || DOT_CLASSES.primary,
          )}
        />
      )}
      {children}
    </span>
  )
}
