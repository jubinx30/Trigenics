import { cn } from '../../utils/cn'

const PADDING_CLASSES = {
  none: 'p-0',
  sm: 'p-3.5',
  md: 'p-4 sm:p-5',
  lg: 'p-5 sm:p-6',
}

const VARIANT_CLASSES = {
  default: 'bg-[#F8FBFF]/95 backdrop-blur-xs border border-[#CFE3F7] shadow-card',
  tinted: 'bg-light-blue/85 border border-[#BBDDF8]',
  gradient: 'bg-gradient-brand text-white border border-transparent shadow-card',
}

/**
 * Surface container with consistent rounded corners and subtle elevation.
 */
export function Card({
  children,
  variant = 'default',
  padding = 'md',
  hoverable = false,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-200',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        PADDING_CLASSES[padding] || PADDING_CLASSES.md,
        hoverable && 'hover:shadow-card-hover hover:-translate-y-0.5 cursor-pointer',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
