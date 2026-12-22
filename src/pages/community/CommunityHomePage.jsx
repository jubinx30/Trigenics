import { useMemo } from 'react'
import {
  ArrowRight,
  Award,
  Bell,
  ChevronRight,
  Globe,
  MapPin,
  Megaphone,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import {
  DEMO_ANNOUNCEMENTS,
  DEMO_PRACTITIONERS,
} from '../../data/communityData'
import { getReadAnnouncementIds } from '../../utils/communityStorage'

/**
 * Rich Community hub combining Centers of Excellence, Worldwide Trigenist Locator,
 * featured practitioners, and Academy announcements.
 */
export function CommunityHomePage() {
  const navigate = useNavigate()

  const readIds = useMemo(() => getReadAnnouncementIds(), [])
  const unreadCount = useMemo(
    () => DEMO_ANNOUNCEMENTS.filter((a) => !readIds.has(a.id)).length,
    [readIds],
  )

  const latestAnnouncements = useMemo(
    () => DEMO_ANNOUNCEMENTS.slice(0, 2),
    [],
  )

  return (
    <div className="min-h-full">
      <PageHeader
        showBrand
        title="Community"
        rightAction={
          <button
            type="button"
            aria-label="Academy Announcements"
            onClick={() => navigate('/community/announcements')}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl text-main transition-colors hover:bg-surface-muted cursor-pointer"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-teal px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </button>
        }
      />

      <main className="mx-auto w-full space-y-6 px-4 py-4">
        {/* Centers of Excellence Practitioner Spotlight */}
        <section className="space-y-3">
          <SectionHeader
            title="Centers of Excellence"
            subtitle="Sample certified practitioners"
            actionLabel="View Directory"
            onAction={() => navigate('/community/centers')}
          />

          <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 scroll-px-4 snap-x snap-mandatory">
            {DEMO_PRACTITIONERS.map((prac, idx) => (
              <Card
                key={prac.id}
                hoverable
                padding="sm"
                onClick={() => navigate(`/community/practitioners/${prac.id}`)}
                className={
                  idx === 0
                    ? 'ml-1 w-[186px] shrink-0 snap-start flex flex-col justify-between gap-3'
                    : 'w-[186px] shrink-0 snap-start flex flex-col justify-between gap-3'
                }
              >
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-navy text-xs font-bold text-white">
                    {prac.initials}
                    <span className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-teal text-white ring-2 ring-white">
                      <ShieldCheck className="h-2.5 w-2.5" />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-xs font-bold text-main">
                      {prac.name}
                    </h3>
                    <p className="truncate text-[10px] text-secondary">
                      {prac.city}, {prac.country}
                    </p>
                  </div>
                </div>

                <p className="text-[11px] leading-snug text-secondary line-clamp-2">
                  {prac.centerName}
                </p>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                  View Profile
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </Card>
            ))}
          </div>
        </section>

        {/* Interactive Find a Trigenist Map Preview Card */}
        <section>
          <Card
            hoverable
            padding="none"
            onClick={() => navigate('/community/locator')}
            className="overflow-hidden"
          >
            <div className="relative h-28 bg-gradient-brand p-4 text-white overflow-hidden">
              {/* Subtle stylized map grid & pins */}
              <svg
                viewBox="0 0 360 110"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 30H360M0 65H360M70 0V110M160 0V110M260 0V110"
                  stroke="white"
                  strokeOpacity="0.25"
                  strokeDasharray="3 3"
                />
                <circle cx="95" cy="44" r="6" fill="#20B9B5" stroke="white" strokeWidth="2" />
                <circle cx="195" cy="34" r="7" fill="#FCD34D" stroke="white" strokeWidth="2" />
                <circle cx="285" cy="72" r="6" fill="#20B9B5" stroke="white" strokeWidth="2" />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-xs">
                    <MapPin className="h-3 w-3 text-[#7CE7E4]" />
                    Worldwide Trigenist Locator
                  </span>
                  <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium">
                    Sample Map
                  </span>
                </div>
                <h2 className="text-base font-extrabold tracking-tight">
                  Find a Trigenist Near You
                </h2>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 p-3.5">
              <p className="text-xs text-secondary">
                Explore practitioner markers across North America, Europe &amp;
                Asia-Pacific.
              </p>
              <Button
                variant="primary"
                size="sm"
                className="shrink-0 rounded-full"
                rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                onClick={(e) => {
                  e.stopPropagation()
                  navigate('/community/locator')
                }}
              >
                Open Map
              </Button>
            </div>
          </Card>
        </section>

        {/* Network Pulse Stats */}
        <section className="grid grid-cols-3 gap-2.5">
          <Card
            hoverable
            padding="sm"
            onClick={() => navigate('/community/centers')}
            className="flex flex-col items-center text-center gap-1"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-light-blue text-primary">
              <Award className="h-4 w-4" />
            </div>
            <p className="text-base font-extrabold text-navy">
              {DEMO_PRACTITIONERS.length}
            </p>
            <p className="text-[10px] font-semibold text-secondary leading-tight">
              Sample Centers
            </p>
          </Card>

          <Card
            hoverable
            padding="sm"
            onClick={() => navigate('/community/locator')}
            className="flex flex-col items-center text-center gap-1"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6F8F7] text-[#148F8C]">
              <Globe className="h-4 w-4" />
            </div>
            <p className="text-base font-extrabold text-navy">4</p>
            <p className="text-[10px] font-semibold text-secondary leading-tight">
              Global Regions
            </p>
          </Card>

          <Card
            hoverable
            padding="sm"
            onClick={() => navigate('/community/announcements')}
            className="flex flex-col items-center text-center gap-1"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-light-blue text-navy">
              <Megaphone className="h-4 w-4" />
            </div>
            <p className="text-base font-extrabold text-navy">{unreadCount}</p>
            <p className="text-[10px] font-semibold text-secondary leading-tight">
              Unread News
            </p>
          </Card>
        </section>

        {/* Trigenics Academy Announcements Feed Preview */}
        <section className="space-y-3">
          <SectionHeader
            title="Academy Announcements"
            subtitle="News, course updates & events"
            actionLabel="See All"
            onAction={() => navigate('/community/announcements')}
          />

          <div className="space-y-2.5">
            {latestAnnouncements.map((item) => {
              const isUnread = !readIds.has(item.id)
              return (
                <Card
                  key={item.id}
                  hoverable
                  padding="sm"
                  onClick={() => navigate(`/community/announcements/${item.id}`)}
                  className="flex items-start gap-3"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                    <Megaphone className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="primary" size="sm">
                        {item.category}
                      </Badge>
                      {isUnread && (
                        <Badge variant="teal" size="sm" dot>
                          Unread
                        </Badge>
                      )}
                    </div>
                    <h3 className="truncate text-xs font-bold text-main sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-secondary line-clamp-1">
                      {item.date} · {item.summary}
                    </p>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-secondary" />
                </Card>
              )
            })}
          </div>
        </section>

        {/* Quick Directory Links */}
        <section className="grid grid-cols-2 gap-3">
          <Card
            hoverable
            padding="sm"
            onClick={() => navigate('/community/centers')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
              <Users className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-main">
                All Practitioners
              </p>
              <p className="text-[10px] text-secondary">Search directory</p>
            </div>
          </Card>

          <Card
            hoverable
            padding="sm"
            onClick={() => navigate('/community/announcements')}
            className="flex items-center gap-2.5"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E6F8F7] text-[#148F8C]">
              <Megaphone className="h-4.5 w-4.5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-main">
                Academy Feed
              </p>
              <p className="text-[10px] text-secondary">All announcements</p>
            </div>
          </Card>
        </section>
      </main>
    </div>
  )
}
