import { useMemo } from 'react'
import { CheckCircle2, Circle, Clock, Play } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { SectionHeader } from '../../components/layout/SectionHeader'
import { getCourseWithState } from '../../utils/courseStorage'
import { getCourseProgressSummary } from '../../utils/studyStorage'

function formatLastStudiedTime(isoString) {
  if (!isoString) return ''
  try {
    return new Date(isoString).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

/**
 * Displays completed materials, remaining materials, overall progress, and last studied info.
 */
export function LearningProgressPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const course = useMemo(() => getCourseWithState(courseId), [courseId])
  const summary = useMemo(
    () => getCourseProgressSummary(courseId),
    [courseId],
  )

  const openResource = (resource) => {
    if (resource.type === 'Video') {
      navigate(`/learning/${courseId}/resources/${resource.id}`)
    } else {
      navigate(`/learning/${courseId}/reader/${resource.id}`)
    }
  }

  const lastStudiedResource =
    summary.lastStudied &&
    summary.resources.find((r) => r.id === summary.lastStudied.resourceId)

  return (
    <div className="min-h-full">
      <PageHeader
        title="Learning Progress"
        subtitle={course ? course.title : 'Self-paced progress'}
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Overall Progress Card */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                Overall Progress
              </p>
              <h1 className="text-xl font-extrabold text-navy">
                {course?.title || 'Distance Learning'}
              </h1>
            </div>
            <Badge variant="teal" size="md" dot>
              {summary.percentage}% Complete
            </Badge>
          </div>

          <ProgressBar
            value={summary.percentage}
            label="Study Materials Completed"
            showValue
            tone="gradient"
          />

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl bg-[#F0FDFA] p-3 border border-[#CCFBF1]">
              <p className="text-xs font-medium text-[#0F766E]">Completed</p>
              <p className="mt-0.5 text-xl font-extrabold text-navy">
                {summary.completedMaterials.length}
              </p>
            </div>
            <div className="rounded-xl bg-light-blue/70 p-3 border border-[#D4E9FA]">
              <p className="text-xs font-medium text-primary">Remaining</p>
              <p className="mt-0.5 text-xl font-extrabold text-navy">
                {summary.remainingMaterials.length}
              </p>
            </div>
          </div>
        </Card>

        {/* Last Studied Information */}
        <Card variant="tinted" className="space-y-3">
          <div className="flex items-center gap-2 text-navy">
            <Clock className="h-4.5 w-4.5 text-primary" />
            <h2 className="text-sm font-bold">Last Studied</h2>
          </div>

          {summary.lastStudied ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-bold text-main">
                  {summary.lastStudied.title}
                </p>
                <p className="text-xs text-secondary">
                  {summary.lastStudied.type} ·{' '}
                  {formatLastStudiedTime(summary.lastStudied.studiedAt)}
                </p>
              </div>
              {lastStudiedResource && (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Play className="h-3.5 w-3.5 fill-current" />}
                  onClick={() => openResource(lastStudiedResource)}
                >
                  Resume
                </Button>
              )}
            </div>
          ) : (
            <p className="text-xs text-secondary">
              You have not opened any study material in this course yet. Open a
              resource below to begin at your own pace.
            </p>
          )}
        </Card>

        {/* Remaining Materials */}
        <section className="space-y-3">
          <SectionHeader
            title={`Remaining Materials (${summary.remainingMaterials.length})`}
          />
          {summary.remainingMaterials.length > 0 ? (
            <div className="space-y-2.5">
              {summary.remainingMaterials.map((item) => (
                <Card
                  key={item.id}
                  hoverable
                  padding="sm"
                  onClick={() => openResource(item)}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Circle className="h-4.5 w-4.5 shrink-0 text-secondary" />
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-main">
                        {item.title}
                      </h3>
                      <p className="text-xs text-secondary">
                        {item.type}
                        {item.fileSize ? ` · ${item.fileSize}` : ''}
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      openResource(item)
                    }}
                  >
                    Study
                  </Button>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-6 text-center">
              <p className="text-sm font-semibold text-teal">
                All study materials in this module have been completed!
              </p>
            </Card>
          )}
        </section>

        {/* Completed Materials */}
        <section className="space-y-3">
          <SectionHeader
            title={`Completed Materials (${summary.completedMaterials.length})`}
          />
          {summary.completedMaterials.length > 0 ? (
            <div className="space-y-2.5">
              {summary.completedMaterials.map((item) => (
                <Card
                  key={item.id}
                  hoverable
                  padding="sm"
                  onClick={() => openResource(item)}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#16A34A]" />
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-main">
                        {item.title}
                      </h3>
                      <p className="text-xs text-secondary">{item.type}</p>
                    </div>
                  </div>
                  <Badge variant="success" size="sm">
                    Done
                  </Badge>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="py-6 text-center">
              <p className="text-xs text-secondary">
                Materials you mark as completed will appear here.
              </p>
            </Card>
          )}
        </section>
      </main>
    </div>
  )
}
