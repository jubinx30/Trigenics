import { useEffect, useState } from 'react'
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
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
 * Detailed view for a learning resource, including interactive video preview or reader launch.
 */
export function ResourceDetailPage() {
  const { courseId, resourceId } = useParams()
  const navigate = useNavigate()

  const resource = getStudyResourceById(courseId, resourceId)
  const [summary, setSummary] = useState(() => getCourseProgressSummary(courseId))
  const [isPlaying, setIsPlaying] = useState(false)
  const [activeChapter, setActiveChapter] = useState(0)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    if (resource) {
      recordLastStudied(courseId, resource)
    }
  }, [courseId, resource])

  if (!resource) {
    return (
      <div className="min-h-full">
        <PageHeader title="Resource Details" showBack />
        <main className="mx-auto max-w-5xl px-4 py-8">
          <Card className="py-8 text-center space-y-3">
            <p className="text-sm text-secondary">Resource not found.</p>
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

  return (
    <div className="min-h-full">
      <PageHeader
        title="Resource Details"
        subtitle={resource.type}
        showBack
        rightAction={
          <button
            type="button"
            aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark resource'}
            onClick={() => setSummary(toggleResourceBookmark(courseId, resource.id))}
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
        {/* Video Player Preview when resource is a Video */}
        {resource.type === 'Video' && (
          <Card padding="none" className="overflow-hidden">
            <div className="relative flex h-52 flex-col items-center justify-center gap-3 bg-gradient-brand p-6 text-white sm:h-64">
              <button
                type="button"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                onClick={() => setIsPlaying((prev) => !prev)}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md border border-white/30 transition-transform hover:scale-105 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-7 w-7 fill-current" />
                ) : (
                  <Play className="h-7 w-7 fill-current ml-0.5" />
                )}
              </button>
              <p className="text-xs font-semibold text-white/90">
                {isPlaying
                  ? `Playing: ${resource.chapters?.[activeChapter] || resource.title}`
                  : 'Tap to preview self-paced study walkthrough'}
              </p>
            </div>
            {resource.chapters && (
              <div className="space-y-2 p-4">
                <p className="text-xs font-bold text-navy">Video Segments</p>
                <div className="space-y-1.5">
                  {resource.chapters.map((chapter, idx) => (
                    <button
                      key={chapter}
                      type="button"
                      onClick={() => {
                        setActiveChapter(idx)
                        setIsPlaying(true)
                      }}
                      className={cn(
                        'flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer',
                        activeChapter === idx
                          ? 'bg-light-blue text-primary font-semibold'
                          : 'bg-app-bg text-secondary hover:text-main',
                      )}
                    >
                      <span>
                        {idx + 1}. {chapter}
                      </span>
                      <Play className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Resource Details Card */}
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="primary" size="sm">
              {resource.type}
            </Badge>
            {resource.fileSize && (
              <Badge variant="neutral" size="sm">
                {resource.fileSize}
              </Badge>
            )}
            <Badge variant={isCompleted ? 'success' : 'neutral'} size="sm" dot>
              {isCompleted ? 'Completed' : 'Not Started'}
            </Badge>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-extrabold text-navy">
              {resource.title}
            </h1>
            <p className="text-sm leading-relaxed text-secondary">
              {resource.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            {resource.type !== 'Video' && (
              <Button
                variant="primary"
                size="md"
                leftIcon={<BookOpen className="h-4 w-4" />}
                onClick={() =>
                  navigate(`/learning/${courseId}/reader/${resource.id}`)
                }
              >
                Open in Reader
              </Button>
            )}

            <Button
              variant="secondary"
              size="md"
              leftIcon={<Download className="h-4 w-4" />}
              onClick={() => {
                downloadSampleResource(resource)
                setDownloaded(true)
                setTimeout(() => setDownloaded(false), 2000)
              }}
            >
              {downloaded ? 'Downloaded' : 'Download Sample'}
            </Button>
          </div>
        </Card>

        {/* Mark Completed + Prev/Next */}
        <Card className="space-y-4">
          <Button
            variant={isCompleted ? 'secondary' : 'primary'}
            size="lg"
            fullWidth
            leftIcon={<CheckCircle2 className="h-4.5 w-4.5" />}
            onClick={() =>
              setSummary(toggleResourceCompleted(courseId, resource.id))
            }
          >
            {isCompleted ? 'Completed (Tap to Undo)' : 'Mark as Completed'}
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              size="sm"
              disabled={!prevResource}
              leftIcon={<ChevronLeft className="h-4 w-4" />}
              onClick={() =>
                prevResource &&
                navigate(`/learning/${courseId}/resources/${prevResource.id}`, {
                  replace: true,
                })
              }
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={!nextResource}
              rightIcon={<ChevronRight className="h-4 w-4" />}
              onClick={() =>
                nextResource &&
                navigate(`/learning/${courseId}/resources/${nextResource.id}`, {
                  replace: true,
                })
              }
            >
              Next
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
