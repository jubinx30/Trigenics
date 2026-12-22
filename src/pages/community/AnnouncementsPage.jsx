import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Award,
  BookOpen,
  Calendar,
  ChevronRight,
  Megaphone,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Card } from '../../components/common/Card'
import { SearchBar } from '../../components/common/SearchBar'
import { PageHeader } from '../../components/layout/PageHeader'
import {
  ANNOUNCEMENT_CATEGORIES,
  DEMO_ANNOUNCEMENTS,
} from '../../data/communityData'
import { cn } from '../../utils/cn'
import { getReadAnnouncementIds } from '../../utils/communityStorage'

function getCategoryIcon(category) {
  switch (category) {
    case 'Course Updates':
      return BookOpen
    case 'Certification News':
      return Award
    case 'Events':
      return Calendar
    case 'Important Notices':
      return AlertCircle
    case 'Academy News':
    default:
      return Megaphone
  }
}

/**
 * Professional Trigenics Academy announcements feed with categories and unread indicators.
 */
export function AnnouncementsPage() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [readIds] = useState(() => getReadAnnouncementIds())

  const unreadCount = useMemo(
    () => DEMO_ANNOUNCEMENTS.filter((a) => !readIds.has(a.id)).length,
    [readIds],
  )

  const filteredAnnouncements = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return DEMO_ANNOUNCEMENTS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      return matchesCategory && matchesQuery
    })
  }, [searchQuery, selectedCategory])

  return (
    <div className="min-h-full">
      <PageHeader
        title="Trigenics Academy"
        subtitle="Announcements & updates"
        showBack
        rightAction={
          <Badge variant={unreadCount > 0 ? 'primary' : 'neutral'} size="sm" dot>
            {unreadCount} Unread
          </Badge>
        }
      />

      <main className="mx-auto max-w-4xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SearchBar
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search announcements..."
            className="sm:max-w-md"
          />
          <Badge variant="neutral" size="sm">
            Demo Announcements
          </Badge>
        </div>

        {/* Category Filters */}
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {ANNOUNCEMENT_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                  active
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-white text-secondary border border-[#E2E8F0] hover:text-main',
                )}
              >
                {category}
              </button>
            )
          })}
        </div>

        {/* Announcement Feed */}
        <div className="space-y-3">
          {filteredAnnouncements.map((item) => {
            const Icon = getCategoryIcon(item.category)
            const isUnread = !readIds.has(item.id)

            return (
              <Card
                key={item.id}
                hoverable
                padding="sm"
                onClick={() => navigate(`/community/announcements/${item.id}`)}
                className={cn(
                  'flex items-start gap-3.5',
                  isUnread && 'border-primary/30 bg-white',
                )}
              >
                <div
                  className={cn(
                    'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl',
                    isUnread
                      ? 'bg-gradient-navy text-white'
                      : 'bg-light-blue text-primary',
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="primary" size="sm">
                        {item.category}
                      </Badge>
                      <span className="text-[11px] font-medium text-secondary">
                        {item.date}
                      </span>
                    </div>

                    {isUnread && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-white">
                        Unread
                      </span>
                    )}
                  </div>

                  <h2 className="text-sm font-bold text-main sm:text-base">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-secondary line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-secondary" />
              </Card>
            )
          })}

          {filteredAnnouncements.length === 0 && (
            <Card className="py-10 text-center">
              <p className="text-sm font-medium text-secondary">
                No announcements match your filter.
              </p>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
