import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const VARIANT_CLASSES = {
  primary: 'bg-navy text-white hover:bg-navy-dark shadow-xs',
  accent: 'bg-primary text-white hover:bg-primary-hover shadow-xs',
  gradient: 'bg-gradient-primary text-white hover:opacity-95 shadow-xs',
  secondary: 'bg-light-blue text-navy hover:bg-[#DCEDFB]',
  outline: 'border border-[#CBD5E1] bg-white text-main hover:bg-app-bg',
  ghost: 'bg-transparent text-secondary hover:bg-surface-muted hover:text-main',
}

const SIZE_CLASSES = {
  sm: 'h-9 px-3.5 text-xs rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-xl gap-2',
  lg: 'h-12 px-6 text-base rounded-2xl gap-2.5',
}

/**
 * Reusable Button component with Trigenics brand variants.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  className,
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
        'active:scale-[0.98] disabled:opacity-55 disabled:pointer-events-none',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" />
      ) : (
        leftIcon && <span className="shrink-0 inline-flex">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!loading && rightIcon && (
        <span className="shrink-0 inline-flex">{rightIcon}</span>
      )}
    </button>
  )
}
