import { useState } from 'react'
import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Package,
  Play,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnatomyIllustration } from '../../components/common/AnatomyIllustration'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { enrollInCourse, getCourseWithState } from '../../utils/courseStorage'

/**
 * Dynamic Course Detail screen for a Trigenics® distance-learning program.
 */
export function CourseDetailPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const [course, setCourse] = useState(() => getCourseWithState(courseId))
  const [justStarted, setJustStarted] = useState(false)

  if (!course) {
    return (
      <div className="min-h-full">
        <PageHeader title="Course Not Found" showBack />
        <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <Card className="mx-auto max-w-md space-y-4 py-8 text-center">
            <h2 className="text-lg font-bold text-main">Course not found</h2>
            <p className="text-sm text-secondary">
              The requested Trigenics® distance-learning course could not be
              found.
            </p>
            <Button
              variant="primary"
              onClick={() => navigate('/learning', { replace: true })}
            >
              Back to Explore Courses
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  const handleStartLearning = () => {
    const updated = enrollInCourse(course.id)
    setCourse(updated)
    setJustStarted(true)
    navigate(`/learning/${course.id}/study`)
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title={course.title}
        subtitle="Distance-Learning Program"
        showBack
      />

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Large Course Hero Image */}
        <div className="relative overflow-hidden rounded-3xl shadow-card">
          <AnatomyIllustration
            region={course.id}
            className="h-52 w-full sm:h-64"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <Badge variant="navy" size="md">
              {course.category}
            </Badge>
            <Badge
              variant={course.enrolled ? 'teal' : 'neutral'}
              size="md"
              dot
              className="bg-white/95"
            >
              {course.status}
            </Badge>
          </div>
        </div>

        {/* Title & Overview */}
        <Card className="space-y-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-xl font-extrabold tracking-tight text-navy">
                {course.title}
              </h1>
              {typeof course.price === 'number' && (
                <span className="text-lg font-extrabold text-primary tabular-nums">
                  ${course.price.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              )}
            </div>
            <p className="text-sm leading-relaxed text-secondary">
              {course.overview}
            </p>
          </div>

          {course.enrolled && (
            <ProgressBar
              value={course.progress}
              label="Your Study Progress"
              showValue
              tone="gradient"
            />
          )}

          {justStarted && (
            <div className="flex items-center gap-2 rounded-xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-2.5 text-xs font-medium text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                You are enrolled! Your distance-learning materials are ready for
                self-paced study.
              </span>
            </div>
          )}

          <Button
            variant="primary"
            size="lg"
            fullWidth
            leftIcon={<Play className="h-4 w-4 fill-current" />}
            onClick={handleStartLearning}
          >
            {course.enrolled ? 'Continue Learning' : 'Start Learning'}
          </Button>
        </Card>

        {/* Learning Objectives */}
        <Card className="space-y-3">
          <h2 className="text-base font-bold text-main">Learning Objectives</h2>
          <ul className="space-y-2.5">
            {course.learningObjectives.map((objective) => (
              <li key={objective} className="flex items-start gap-2.5 text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span className="text-secondary leading-relaxed">
                  {objective}
                </span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Distance-Learning Information Grid */}
        <div className="grid gap-3.5">
          <Card className="space-y-2">
            <div className="flex items-center gap-2 text-primary">
              <Package className="h-5 w-5" />
              <h2 className="text-sm font-bold text-main">
                Course Material Information
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-secondary sm:text-sm">
              {course.courseMaterials}
            </p>
          </Card>

          <Card className="space-y-2">
            <div className="flex items-center gap-2 text-teal">
              <Clock className="h-5 w-5" />
              <h2 className="text-sm font-bold text-main">
                Self-Paced Learning
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-secondary sm:text-sm">
              {course.selfPacedInfo}
            </p>
          </Card>

          <Card className="space-y-2">
            <div className="flex items-center gap-2 text-navy">
              <ClipboardCheck className="h-5 w-5" />
              <h2 className="text-sm font-bold text-main">
                Examination Information
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-secondary sm:text-sm">
              {course.examinationInfo}
            </p>
          </Card>

          <Card variant="tinted" className="space-y-2">
            <div className="flex items-center gap-2 text-navy">
              <Award className="h-5 w-5 text-primary" />
              <h2 className="text-sm font-bold text-navy">
                RTP® Designation Information
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-navy/80 sm:text-sm">
              {course.rtpInfo}
            </p>
          </Card>
        </div>
      </main>
    </div>
  )
}
