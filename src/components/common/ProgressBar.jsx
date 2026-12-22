import { cn } from '../../utils/cn'

const TONE_CLASSES = {
  gradient: 'bg-gradient-primary',
  primary: 'bg-primary',
  teal: 'bg-teal',
  navy: 'bg-navy',
}

/**
 * Horizontal progress indicator for courses, certifications, and goals.
 */
export function ProgressBar({
  value = 0,
  max = 100,
  label,
  showValue = false,
  tone = 'gradient',
  size = 'md',
  className,
}) {
  const safeMax = max > 0 ? max : 100
  const percentage = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)))

  return (
    <div className={cn('w-full', className)}>
      {(label || showValue) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          {label && <span className="font-medium text-secondary">{label}</span>}
          {showValue && (
            <span className="font-semibold text-navy tabular-nums">{percentage}%</span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'w-full overflow-hidden rounded-full bg-light-blue',
          size === 'sm' ? 'h-1.5' : 'h-2.5',
        )}
      >
        <div
          className={cn(
            'h-full rounded-full transition-all duration-500 ease-out',
            TONE_CLASSES[tone] || TONE_CLASSES.gradient,
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
