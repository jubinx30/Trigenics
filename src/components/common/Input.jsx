import { useId } from 'react'
import { cn } from '../../utils/cn'

/**
 * Reusable form Input component with optional label, icons, and validation state.
 */
export function Input({
  label,
  helperText,
  error,
  leftIcon,
  rightIcon,
  className,
  inputClassName,
  id,
  ...props
}) {
  const generatedId = useId()
  const inputId = id || generatedId

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-xs font-semibold text-main"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-3.5 text-secondary inline-flex">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            'h-11 w-full rounded-xl border bg-white text-sm text-main placeholder:text-[#94A3B8]',
            'transition-colors duration-150 focus:outline-none focus:ring-2',
            error
              ? 'border-[#DC2626] focus:border-[#DC2626] focus:ring-[#DC2626]/20'
              : 'border-[#E2E8F0] focus:border-primary focus:ring-primary/20',
            leftIcon ? 'pl-10' : 'pl-3.5',
            rightIcon ? 'pr-10' : 'pr-3.5',
            inputClassName,
          )}
          {...props}
        />
        {rightIcon && (
          <span className="absolute right-3.5 text-secondary inline-flex">
            {rightIcon}
          </span>
        )}
      </div>
      {error ? (
        <p className="mt-1 text-xs font-medium text-[#DC2626]">{error}</p>
      ) : (
        helperText && <p className="mt-1 text-xs text-secondary">{helperText}</p>
      )}
    </div>
  )
}
