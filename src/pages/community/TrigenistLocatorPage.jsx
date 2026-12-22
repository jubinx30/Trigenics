import { useMemo, useState } from 'react'
import { ChevronRight, MapPin, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { SearchBar } from '../../components/common/SearchBar'
import { TrigenistMap } from '../../components/community/TrigenistMap'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { DEMO_PRACTITIONERS } from '../../data/communityData'
import { cn } from '../../utils/cn'

/**
 * Interactive map-based practitioner discovery screen using Leaflet + OpenStreetMap.
 */
export function TrigenistLocatorPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [mapMode, setMapMode] = useState('map')
  const [selectedPractitioner, setSelectedPractitioner] = useState(
    DEMO_PRACTITIONERS[1],
  )

  const filteredPractitioners = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return DEMO_PRACTITIONERS
    return DEMO_PRACTITIONERS.filter(
      (item) =>
        item.country.toLowerCase().includes(query) ||
        item.region.toLowerCase().includes(query) ||
        item.city.toLowerCase().includes(query) ||
        item.state.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query),
    )
  }, [searchQuery])

  return (
    <div className="min-h-full">
      <PageHeader
        title="Worldwide Trigenist Locator"
        subtitle="Sample demonstration map"
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by country, region, or city..."
            className="sm:max-w-md"
          />
          <Badge variant="neutral" size="sm">
            Sample Demonstration Markers
          </Badge>
        </div>

        {/* Interactive Map Container */}
        <Card padding="none" className="relative overflow-hidden">
          {/* Map / Satellite View Toggle */}
          <div className="absolute top-3 right-3 z-20 flex rounded-full bg-white p-1 shadow-card border border-[#E2E8F0]">
            {['map', 'satellite'].map((mode) => {
              const active = mapMode === mode
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setMapMode(mode)}
                  className={cn(
                    'rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors cursor-pointer',
                    active
                      ? 'bg-primary text-white'
                      : 'text-secondary hover:text-main',
                  )}
                >
                  {mode === 'map' ? 'Map' : 'Satellite'}
                </button>
              )
            })}
          </div>

          <TrigenistMap
            practitioners={filteredPractitioners}
            selectedId={selectedPractitioner?.id}
            mapMode={mapMode}
            onSelectPractitioner={setSelectedPractitioner}
          />

          {/* Selected Marker Info Card */}
          {selectedPractitioner && (
            <div className="border-t border-[#EDF2F7] bg-white p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-navy text-sm font-bold text-white">
                    {selectedPractitioner.initials}
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <h2 className="truncate text-sm font-bold text-main sm:text-base">
                      {selectedPractitioner.name}
                    </h2>
                    <p className="truncate text-xs text-secondary">
                      {selectedPractitioner.designation}
                    </p>
                    <p className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {selectedPractitioner.city}, {selectedPractitioner.country}
                      </span>
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Close selected practitioner"
                  onClick={() => setSelectedPractitioner(null)}
                  className="rounded-full p-1 text-secondary hover:bg-surface-muted hover:text-main cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3">
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  onClick={() =>
                    navigate(
                      `/community/practitioners/${selectedPractitioner.id}`,
                    )
                  }
                >
                  View Profile
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* Search Results Below Map */}
        <section className="space-y-3">
          <SectionHeader
            title={`Locator Results (${filteredPractitioners.length})`}
            subtitle="Sample practitioners — ready for official directory integration"
          />

          <div className="space-y-2.5">
            {filteredPractitioners.map((prac) => {
              const isSelected = selectedPractitioner?.id === prac.id
              return (
                <Card
                  key={prac.id}
                  hoverable
                  padding="sm"
                  onClick={() => setSelectedPractitioner(prac)}
                  className={cn(
                    'flex items-center justify-between gap-3',
                    isSelected && 'border-primary ring-1 ring-primary/30',
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-blue text-xs font-bold text-navy">
                      {prac.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-main">
                        {prac.name}
                      </h3>
                      <p className="truncate text-xs text-secondary">
                        {prac.city}, {prac.state}, {prac.country}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        navigate(`/community/practitioners/${prac.id}`)
                      }}
                    >
                      View Profile
                    </Button>
                    <ChevronRight className="h-4 w-4 text-secondary hidden sm:block" />
                  </div>
                </Card>
              )
            })}

            {filteredPractitioners.length === 0 && (
              <Card className="py-8 text-center">
                <p className="text-sm text-secondary">
                  No sample locations match &ldquo;{searchQuery}&rdquo;.
                </p>
              </Card>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}
