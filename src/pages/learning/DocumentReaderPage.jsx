import { useEffect, useState } from 'react'
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { getStudyResourceById } from '../../data/studyMaterials'
import { cn } from '../../utils/cn'
import { downloadSampleResource } from '../../utils/downloadSampleFile'
import {
  getCourseProgressSummary,
  recordLastStudied,
  toggleResourceBookmark,
  toggleResourceCompleted,
} from '../../utils/studyStorage'

/**
 * Clean distraction-free PDF/Document reader for self-paced distance learning.
 */
export function DocumentReaderPage() {
  const { courseId, resourceId } = useParams()
  const navigate = useNavigate()

  const resource = getStudyResourceById(courseId, resourceId)
  const [summary, setSummary] = useState(() => getCourseProgressSummary(courseId))
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    if (resource) {
      recordLastStudied(courseId, resource)
    }
  }, [courseId, resource])

  if (!resource) {
    return (
      <div className="min-h-full">
        <PageHeader title="Reader" showBack />
        <main className="mx-auto max-w-5xl px-4 py-8">
          <Card className="py-8 text-center space-y-3">
            <p className="text-sm text-secondary">Document not found.</p>
            <Button onClick={() => navigate(`/learning/${courseId}/materials`)}>
              Back to Materials
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const resources = summary.resources
  const currentIndex = resources.findIndex((r) => r.id === resource.id)
  const prevResource = currentIndex > 0 ? resources[currentIndex - 1] : null
  const nextResource =
    currentIndex >= 0 && currentIndex < resources.length - 1
      ? resources[currentIndex + 1]
      : null

  const isCompleted = summary.completedSet.has(resource.id)
  const isBookmarked = summary.bookmarkedSet.has(resource.id)

  const handleToggleBookmark = () => {
    setSummary(toggleResourceBookmark(courseId, resource.id))
  }

  const handleToggleCompleted = () => {
    setSummary(toggleResourceCompleted(courseId, resource.id))
  }

  const navigateToResource = (target) => {
    if (!target) return
    if (target.type === 'Video') {
      navigate(`/learning/${courseId}/resources/${target.id}`, { replace: true })
    } else {
      navigate(`/learning/${courseId}/reader/${target.id}`, { replace: true })
    }
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title={resource.title}
        subtitle={`${resource.type}${resource.fileSize ? ` · ${resource.fileSize}` : ''}`}
        showBack
        rightAction={
          <button
            type="button"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark document'}
            onClick={handleToggleBookmark}
            className={cn(
              'inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors cursor-pointer',
              isBookmarked
                ? 'bg-light-blue text-primary'
                : 'text-secondary hover:bg-surface-muted hover:text-main',
            )}
          >
            <Bookmark
              className={cn('h-4.5 w-4.5', isBookmarked && 'fill-primary')}
            />
          </button>
        }
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Document Meta Bar */}
        <Card padding="sm" className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-light-blue text-primary">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="primary" size="sm">
                  {resource.type}
                </Badge>
                <Badge
                  variant={isCompleted ? 'success' : 'neutral'}
                  size="sm"
                  dot
                >
                  {isCompleted ? 'Completed' : 'In Study'}
                </Badge>
              </div>
            </div>
          </div>

          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Download className="h-3.5 w-3.5" />}
            onClick={() => {
              downloadSampleResource(resource)
              setDownloaded(true)
              setTimeout(() => setDownloaded(false), 2000)
            }}
          >
            {downloaded ? 'Downloaded' : 'Download'}
          </Button>
        </Card>

        {/* Reading Area */}
        <Card padding="lg" className="space-y-6">
          <div className="border-b border-[#EDF2F7] pb-4 space-y-1.5">
            <h1 className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
              {resource.title}
            </h1>
            <p className="text-xs text-secondary sm:text-sm">
              {resource.summary}
            </p>
          </div>

          <div className="space-y-6">
            {(resource.sections || []).map((section) => (
              <article key={section.heading} className="space-y-2">
                <h2 className="text-base font-bold text-main">
                  {section.heading}
                </h2>
                <p className="whitespace-pre-line text-sm leading-7 text-secondary">
                  {section.body}
                </p>
              </article>
            ))}
          </div>
        </Card>

        {/* Completion & Previous/Next Controls */}
        <Card className="space-y-4">
          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            size="lg"
            fullWidth
            leftIcon={<CheckCircle2 className="h-4.5 w-4.5" />}
            onClick={handleToggleCompleted}
          >
            {isCompleted ? 'Completed (Tap to Undo)' : 'Mark as Completed'}
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={!prevResource}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
              onClick={() => navigateToResource(prevResource)}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!nextResource}
              rightIcon={<ChevronRight className="h-4 w-4" />}
              onClick={() => navigateToResource(nextResource)}
            >
              Next
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
