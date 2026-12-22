import { ChevronRight, Heart, MapPin, ShieldCheck } from 'lucide-react'
import { Card } from '../common/Card'
import { cn } from '../../utils/cn'

/**
 * Displays a certified Trigenics practitioner row card.
 */
export function PractitionerCard({
  practitioner,
  onSelect,
  onToggleFavorite,
  className,
}) {
  const {
    name,
    credentials,
    location,
    specialty,
    isFavorite = false,
    verified = true,
    initials,
  } = practitioner

  return (
    <Card
      hoverable
      padding="sm"
      onClick={() => onSelect?.(practitioner)}
      className={cn('flex items-center gap-3.5', className)}
    >
      <div className="relative flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-gradient-navy text-sm font-bold text-white shadow-xs">
        {initials || name.slice(0, 2).toUpperCase()}
        {verified && (
          <span
            title="Verified Practitioner"
            className="absolute -right-0.5 -bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-teal text-white ring-2 ring-white"
          >
            <ShieldCheck className="h-3 w-3" />
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="truncate text-sm font-bold text-main sm:text-base">
            {name}
          </h3>
          {onToggleFavorite && (
            <button
              type="button"
              aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
              onClick={(e) => {
                e.stopPropagation()
                onToggleFavorite(practitioner)
              }}
              className="rounded-full p-1 text-secondary transition-colors hover:bg-light-blue hover:text-primary cursor-pointer"
            >
              <Heart
                className={cn(
                  'h-4 w-4',
                  isFavorite && 'fill-primary text-primary',
                )}
              />
            </button>
          )}
        </div>

        <p className="truncate text-xs text-secondary">{credentials}</p>

        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="inline-flex items-center gap-1 font-medium text-primary">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            {location}
          </span>
          {specialty && (
            <span className="truncate text-[11px] text-secondary">
              {specialty}
            </span>
          )}
        </div>
      </div>

      <ChevronRight className="h-4 w-4 shrink-0 text-secondary" />
    </Card>
  )
}
