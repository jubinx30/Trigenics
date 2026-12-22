import { useMemo } from 'react'
import {
  BarChart3,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  Clock,
  FolderOpen,
  Play,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnatomyIllustration } from '../../components/common/AnatomyIllustration'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { getCourseWithState } from '../../utils/courseStorage'
import { getCourseProgressSummary } from '../../utils/studyStorage'

/**
 * Self-paced course learning overview with resume learning and quick links.
 */
export function CourseStudyOverviewPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const course = useMemo(() => getCourseWithState(courseId), [courseId])
  const summary = useMemo(
    () => getCourseProgressSummary(courseId),
    [courseId],
  )

  if (!course) {
    return (
      <div className="min-h-full">
        <PageHeader title="Study Overview" showBack />
        <main className="mx-auto max-w-5xl px-4 py-8">
          <Card className="text-center py-8 space-y-3">
            <p className="text-sm text-secondary">Course not found.</p>
            <Button onClick={() => navigate('/learning')}>
              Back to Explore Courses
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const nextResource =
    (summary.lastStudied &&
      summary.resources.find((r) => r.id === summary.lastStudied.resourceId)) ||
    summary.remainingMaterials[0] ||
    summary.resources[0]

  const openResource = (resource) => {
    if (resource.type === 'Video') {
      navigate(`/learning/${course.id}/resources/${resource.id}`)
    } else {
      navigate(`/learning/${course.id}/reader/${resource.id}`)
    }
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title={`${course.title} · Study`}
        subtitle="Self-paced distance learning"
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Self-paced Hero Card */}
        <Card variant="gradient" padding="md" className="relative overflow-hidden">
          <div className="flex flex-col gap-3">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold">
                <Clock className="h-3.5 w-3.5 text-[#7CE7E4]" />
                <span>Self-Paced Study · No Fixed Deadlines</span>
              </div>
              <h1 className="text-xl font-extrabold">
                {course.title}
              </h1>
              <p className="text-xs text-white/85">
                Access your sent distance-learning materials, read at your own
                pace, and bookmark key sections whenever you need them.
              </p>
            </div>
            <AnatomyIllustration
              region={course.id}
              className="h-24 w-full rounded-2xl border border-white/20"
            />
          </div>
        </Card>

        {/* Resume Learning Card */}
        <Card className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                {summary.lastStudied ? 'Resume Learning' : 'Recommended Next'}
              </p>
              <h2 className="text-base font-bold text-main">
                {nextResource?.title}
              </h2>
              <p className="text-xs text-secondary">
                {summary.completedMaterials.length} of{' '}
                {summary.resources.length} study materials completed
              </p>
            </div>
            <Badge variant="teal" size="sm" dot>
              {summary.percentage}% Done
            </Badge>
          </div>

          <ProgressBar
            value={summary.percentage}
            label="Overall Course Progress"
            showValue
            tone="gradient"
          />

          {nextResource && (
            <Button
              variant="primary"
              size="md"
              fullWidth
              leftIcon={<Play className="h-4 w-4 fill-current" />}
              onClick={() => openResource(nextResource)}
            >
              {summary.lastStudied ? 'Resume Learning' : 'Start Studying'}
            </Button>
          )}
        </Card>

        {/* Module Navigation Cards */}
        <section className="grid gap-3">
          <Card
            hoverable
            onClick={() => navigate(`/learning/${course.id}/materials`)}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                <FolderOpen className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-main">
                  Study Materials Library
                </h3>
                <p className="text-xs text-secondary">
                  {summary.resources.length} PDFs, documents, videos &amp; guides
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-secondary shrink-0" />
          </Card>

          <Card
            hoverable
            onClick={() => navigate(`/learning/${course.id}/progress`)}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F8F7] text-[#148F8C]">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-main">
                  Learning Progress
                </h3>
                <p className="text-xs text-secondary">
                  Completed &amp; remaining study materials
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-secondary shrink-0" />
          </Card>

          <Card
            hoverable
            onClick={() => navigate(`/learning/${course.id}/exam`)}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-light-blue text-navy">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-main">
                  Online Examination
                </h3>
                <p className="text-xs text-secondary">
                  Take exam when prepared
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-secondary shrink-0" />
          </Card>
        </section>

        {/* Quick Materials List */}
        <section className="space-y-3">
          <SectionHeader
            title="Course Materials"
            actionLabel="Full Library"
            onAction={() => navigate(`/learning/${course.id}/materials`)}
          />
          <div className="space-y-2.5">
            {summary.resources.map((resource) => {
              const isCompleted = summary.completedSet.has(resource.id)
              return (
                <Card
                  key={resource.id}
                  hoverable
                  padding="sm"
                  onClick={() => openResource(resource)}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-light-blue text-primary">
                      <BookOpen className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-main">
                        {resource.title}
                      </h3>
                      <p className="text-xs text-secondary">
                        {resource.type}
                        {resource.fileSize ? ` · ${resource.fileSize}` : ''}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={isCompleted ? 'success' : 'neutral'}
                    size="sm"
                    dot
                  >
                    {isCompleted ? 'Completed' : 'To Study'}
                  </Badge>
                </Card>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
