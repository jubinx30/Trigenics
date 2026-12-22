import { useMemo, useState } from 'react'
import { ArrowRight, CheckCircle2, Megaphone } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { DEMO_ANNOUNCEMENTS } from '../../data/communityData'
import {
  getReadAnnouncementIds,
  toggleAnnouncementRead,
} from '../../utils/communityStorage'

/**
 * Announcement detail view with full message, related links, and Mark as Read toggle.
 */
export function AnnouncementDetailPage() {
  const { announcementId } = useParams()
  const navigate = useNavigate()

  const announcement = useMemo(
    () => DEMO_ANNOUNCEMENTS.find((a) => a.id === announcementId),
    [announcementId],
  )
  const [readIds, setReadIds] = useState(() => getReadAnnouncementIds())

  if (!announcement) {
    return (
      <div className="min-h-full">
        <PageHeader title="Announcement" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <p className="text-sm text-secondary">Announcement not found.</p>
            <Button onClick={() => navigate('/community/announcements')}>
              Back to Announcements
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const isRead = readIds.has(announcement.id)

  return (
    <div className="min-h-full">
      <PageHeader
        title="Trigenics Academy"
        subtitle={announcement.category}
        showBack
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Announcement Visual Banner */}
        <Card variant="gradient" padding="lg" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="navy" size="sm" className="bg-white/20 text-white">
              {announcement.category}
            </Badge>
            <span className="text-xs font-medium text-white/85">
              {announcement.date}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
              <Megaphone className="h-5 w-5 text-[#7CE7E4]" />
            </div>
            <h1 className="text-lg font-extrabold leading-snug sm:text-2xl">
              {announcement.title}
            </h1>
          </div>
        </Card>

        {/* Full Message */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <Badge variant="neutral" size="sm">
              Demo Announcement Content
            </Badge>
            <Badge variant={isRead ? 'success' : 'primary'} size="sm" dot>
              {isRead ? 'Read' : 'Unread'}
            </Badge>
          </div>

          <p className="text-sm leading-7 text-main">
            {announcement.fullMessage}
          </p>

          <Button
            variant={isRead ? 'secondary' : 'primary'}
            size="md"
            fullWidth
            leftIcon={<CheckCircle2 className="h-4 w-4" />}
            onClick={() => setReadIds(toggleAnnouncementRead(announcement.id))}
          >
            {isRead ? 'Marked as Read (Tap to Mark Unread)' : 'Mark as Read'}
          </Button>
        </Card>

        {/* Related Links */}
        {announcement.relatedLinks?.length > 0 && (
          <Card className="space-y-3">
            <h2 className="text-sm font-bold text-navy">Related Links</h2>
            <div className="flex flex-wrap gap-2.5">
              {announcement.relatedLinks.map((link) => (
                <Button
                  key={link.to}
                  variant="secondary"
                  size="sm"
                  rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  onClick={() => navigate(link.to)}
                >
                  {link.label}
                </Button>
              ))}
            </div>
          </Card>
        )}
      </main>
    </div>
  )
}
