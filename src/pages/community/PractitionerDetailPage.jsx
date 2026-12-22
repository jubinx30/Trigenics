import { useMemo, useState } from 'react'
import { Building2, Heart, Info, MapPin, ShieldCheck } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { DEMO_PRACTITIONERS } from '../../data/communityData'
import { cn } from '../../utils/cn'
import {
  getFavoritePractitionerIds,
  toggleFavoritePractitioner,
} from '../../utils/communityStorage'

/**
 * Practitioner profile details screen displaying demo directory information.
 */
export function PractitionerDetailPage() {
  const { practitionerId } = useParams()
  const navigate = useNavigate()

  const practitioner = useMemo(
    () => DEMO_PRACTITIONERS.find((p) => p.id === practitionerId),
    [practitionerId],
  )
  const [favorites, setFavorites] = useState(() => getFavoritePractitionerIds())

  if (!practitioner) {
    return (
      <div className="min-h-full">
        <PageHeader title="Practitioner Profile" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <p className="text-sm text-secondary">
              Practitioner profile not found.
            </p>
            <Button onClick={() => navigate('/community/centers')}>
              Back to Centers of Excellence
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const isFav = favorites.has(practitioner.id)

  return (
    <div className="min-h-full">
      <PageHeader
        title="Practitioner Profile"
        subtitle="Sample Directory Entry"
        showBack
        rightAction={
          <button
            type="button"
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            onClick={() =>
              setFavorites(toggleFavoritePractitioner(practitioner.id))
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-secondary hover:bg-surface-muted hover:text-primary cursor-pointer"
          >
            <Heart
              className={cn('h-5 w-5', isFav && 'fill-primary text-primary')}
            />
          </button>
        }
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Profile Header Card */}
        <Card className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-navy text-xl font-bold text-white shadow-card">
            {practitioner.initials}
            <span className="absolute -right-0.5 -bottom-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-teal text-white ring-2 ring-white">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
          </div>

          <div className="space-y-1.5">
            <Badge variant="neutral" size="sm">
              Demo Profile
            </Badge>
            <h1 className="text-xl font-extrabold text-navy">
              {practitioner.name}
            </h1>
            <p className="text-sm font-medium text-secondary">
              {practitioner.designation}
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
              <MapPin className="h-3.5 w-3.5" />
              <span>
                {practitioner.city}, {practitioner.state}, {practitioner.country}
              </span>
            </p>
          </div>
        </Card>

        {/* Center of Excellence Info */}
        <Card className="space-y-2.5">
          <div className="flex items-center gap-2 text-navy">
            <Building2 className="h-5 w-5 text-primary" />
            <h2 className="text-base font-bold">Center of Excellence</h2>
          </div>
          <p className="text-sm font-semibold text-main">
            {practitioner.centerName}
          </p>
          <p className="text-xs leading-relaxed text-secondary sm:text-sm">
            {practitioner.bio}
          </p>
        </Card>

        {/* Contact Information Placeholder */}
        <Card variant="tinted" className="space-y-2">
          <div className="flex items-center gap-2 text-navy">
            <Info className="h-4.5 w-4.5 text-primary" />
            <h2 className="text-sm font-bold">Contact Information</h2>
          </div>
          <p className="text-xs leading-relaxed text-navy/85 sm:text-sm">
            {practitioner.contactNote}
          </p>
        </Card>
      </main>
    </div>
  )
}
