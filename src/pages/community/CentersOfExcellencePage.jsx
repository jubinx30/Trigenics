import { useMemo, useState } from 'react'
import { ChevronRight, Heart, Info, MapPin, ShieldCheck } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Card } from '../../components/common/Card'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { DEMO_PRACTITIONERS, REGION_FILTERS } from '../../data/communityData'
import { cn } from '../../utils/cn'
import {
  getFavoritePractitionerIds,
  toggleFavoritePractitioner,
} from '../../utils/communityStorage'

/**
 * Centers of Excellence directory with search across name, city, state, and country.
 */
export function CentersOfExcellencePage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRegion, setSelectedRegion] = useState('All')
  const [favorites, setFavorites] = useState(() => getFavoritePractitionerIds())

  const filteredPractitioners = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return DEMO_PRACTITIONERS.filter((item) => {
      const matchesRegion =
        selectedRegion === 'All' || item.region === selectedRegion
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query) ||
        item.state.toLowerCase().includes(query) ||
        item.country.toLowerCase().includes(query) ||
        item.centerName.toLowerCase().includes(query)
      return matchesRegion && matchesQuery
    })
  }, [searchQuery, selectedRegion])

  const handleToggleFavorite = (e, practitionerId) => {
    e.stopPropagation()
    setFavorites(toggleFavoritePractitioner(practitionerId))
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Trigenics® Centers of Excellence"
        subtitle="Practitioner directory"
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Intro & Demo Notice */}
        <Card variant="tinted" className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-navy">
              <Info className="h-4.5 w-4.5 text-primary" />
              <h1 className="text-sm font-bold sm:text-base">
                Trigenics® Centers of Excellence
              </h1>
            </div>
            <Badge variant="neutral" size="sm" className="bg-white">
              Sample Directory Data (Demo)
            </Badge>
          </div>
          <p className="text-xs leading-relaxed text-navy/85 sm:text-sm">
            Explore certified Trigenics® practitioners and Centers of
            Excellence. Search by practitioner name, city, state, or country.
            Listings below are sample demonstration entries until connected to
            the official directory.
          </p>
        </Card>

        {/* Search & Region Filters */}
        <section className="space-y-3">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, city, state, or country..."
          />

          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
            {REGION_FILTERS.map((region) => {
              const active = selectedRegion === region
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={cn(
                    'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    active
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
                  )}
                >
                  {region}
                </button>
              )
            })}
          </div>
        </section>

        {/* Practitioner Cards Grid */}
        <section className="grid grid-cols-1 gap-3">
          {filteredPractitioners.map((prac) => {
            const isFav = favorites.has(prac.id)
            return (
              <Card
                key={prac.id}
                hoverable
                padding="sm"
                onClick={() => navigate(`/community/practitioners/${prac.id}`)}
                className="flex w-full min-w-0 items-center gap-3 overflow-hidden"
              >
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-navy text-sm font-bold text-white shadow-xs">
                  {prac.initials}
                  <span className="absolute -right-0.5 -bottom-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-teal text-white ring-2 ring-white">
                    <ShieldCheck className="h-3 w-3" />
                  </span>
                </div>

                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="truncate text-sm font-bold text-main sm:text-base">
                      {prac.name}
                    </h2>
                    <button
                      type="button"
                      aria-label={
                        isFav ? 'Remove from favorites' : 'Add to favorites'
                      }
                      onClick={(e) => handleToggleFavorite(e, prac.id)}
                      className="rounded-full p-1 text-secondary transition-colors hover:bg-light-blue hover:text-primary cursor-pointer"
                    >
                      <Heart
                        className={cn(
                          'h-4 w-4',
                          isFav && 'fill-primary text-primary',
                        )}
                      />
                    </button>
                  </div>

                  <p className="truncate text-xs text-secondary">
                    {prac.designation}
                  </p>
                  <p className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>
                      {prac.city}, {prac.state}, {prac.country}
                    </span>
                  </p>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-secondary" />
              </Card>
            )
          })}
        </section>

        {filteredPractitioners.length === 0 && (
          <Card className="py-10 text-center">
            <p className="text-sm font-medium text-secondary">
              No sample practitioners match &ldquo;{searchQuery}&rdquo;.
            </p>
          </Card>
        )}
      </main>
    </div>
  )
}
