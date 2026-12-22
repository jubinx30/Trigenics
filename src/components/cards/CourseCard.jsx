import { BookOpen, Clock, PlayCircle } from 'lucide-react'
import { AnatomyIllustration } from '../common/AnatomyIllustration'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { ProgressBar } from '../common/ProgressBar'
import { cn } from '../../utils/cn'

/**
 * Displays a Trigenics Academy course with metadata and optional progress.
 */
export function CourseCard({ course, onSelect, className }) {
  const {
    id,
    title,
    category,
    level,
    duration,
    modulesCount,
    progress,
    instructor,
    accent = 'from-[#173F70] to-[#258BC9]',
  } = course

  return (
    <Card
      hoverable
      padding="none"
      onClick={() => onSelect?.(course)}
      className={cn('overflow-hidden flex flex-col', className)}
    >
      <div
        className={cn(
          'relative flex h-32 items-end justify-between overflow-hidden bg-gradient-to-br p-4 text-white',
          accent,
        )}
      >
        <div className="pointer-events-none absolute inset-0">
          <AnatomyIllustration region={id} className="h-full w-full" />
        </div>
        <div className="relative z-10 flex items-center gap-2">
          {level && (
            <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-xs">
              {level}
            </span>
          )}
        </div>
        <PlayCircle className="relative z-10 h-8 w-8 text-white/95 shrink-0 drop-shadow-xs" />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <Badge variant="primary" size="sm">
              {category}
            </Badge>
          </div>
          <h3 className="text-sm font-bold leading-snug text-main line-clamp-2 sm:text-base">
            {title}
          </h3>
          {instructor && (
            <p className="mt-1 text-xs text-secondary">{instructor}</p>
          )}
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center gap-4 text-xs text-secondary">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-primary" />
              {duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5 text-teal" />
              {modulesCount} modules
            </span>
          </div>

          {typeof progress === 'number' && (
            <ProgressBar
              value={progress}
              label="Course progress"
              showValue
              size="sm"
            />
          )}
        </div>
      </div>
    </Card>
  )
}
