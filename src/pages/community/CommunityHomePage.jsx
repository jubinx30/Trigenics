import { useMemo } from 'react'
import { ArrowRight, Award, Bell, MapPin, Megaphone } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { DEMO_ANNOUNCEMENTS } from '../../data/communityData'
import { getReadAnnouncementIds } from '../../utils/communityStorage'

/**
 * Community landing page connecting Centers of Excellence, Trigenist Locator, and Announcements.
 */
export function CommunityHomePage() {
  const navigate = useNavigate()

  const unreadCount = useMemo(() => {
    const readIds = getReadAnnouncementIds()
    return DEMO_ANNOUNCEMENTS.filter((a) => !readIds.has(a.id)).length
  }, [])

  const sections = [
    {
      id: 'centers',
      title: 'Centers of Excellence',
      description:
        'Browse certified practitioners and regional Centers of Excellence.',
      icon: Award,
      iconBg: 'bg-light-blue text-primary',
      to: '/community/centers',
    },
    {
      id: 'locator',
      title: 'Find a Trigenist',
      description:
        'Locate a Trigenist near you on the interactive worldwide map.',
      icon: MapPin,
      iconBg: 'bg-[#E6F8F7] text-[#148F8C]',
      to: '/community/locator',
    },
    {
      id: 'announcements',
      title: 'Trigenics Academy Announcements',
      description:
        'Read Academy news, course updates, certification notices, and events.',
      icon: Megaphone,
      iconBg: 'bg-light-blue text-navy',
      badge: unreadCount > 0 ? `${unreadCount} Unread` : null,
      to: '/community/announcements',
    },
  ]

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

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Three Feature Cards */}
        <section className="grid gap-3.5">
          {sections.map((item) => {
            const Icon = item.icon
            return (
              <Card
                key={item.id}
                hoverable
                onClick={() => navigate(item.to)}
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    {item.badge && (
                      <Badge variant="teal" size="sm" dot>
                        {item.badge}
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-main">
                      {item.title}
                    </h2>
                    <p className="text-xs leading-relaxed text-secondary sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  onClick={(e) => {
                    e.stopPropagation()
                    navigate(item.to)
                  }}
                >
                  Explore
                </Button>
              </Card>
            )
          })}
        </section>
      </main>
    </div>
  )
}
