import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Play,
  RotateCcw,
  Sliders,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { PageHeader } from '../../components/layout/PageHeader'
import { getExamQuestionsForCourse } from '../../data/examQuestions'
import { getCourseWithState } from '../../utils/courseStorage'
import {
  clearExamDraft,
  DEFAULT_EXAM_CONFIG,
  getExamDraft,
  getExamResult,
  saveExamDraft,
} from '../../utils/examStorage'

const QUESTION_COUNT_OPTIONS = [4, 5, 6]
const DURATION_OPTIONS = [
  { label: 'Untimed', value: 0 },
  { label: '5 min', value: 5 },
  { label: '15 min', value: 15 },
  { label: '30 min', value: 30 },
]
const PASSING_OPTIONS = [60, 70, 80]

/**
 * Examination introduction screen with configurable rules and instructions.
 */
export function ExamIntroPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const course = useMemo(() => getCourseWithState(courseId), [courseId])
  const maxAvailable = useMemo(
    () => getExamQuestionsForCourse(courseId).length,
    [courseId],
  )
  const existingDraft = useMemo(() => getExamDraft(courseId), [courseId])
  const lastResult = useMemo(() => getExamResult(courseId), [courseId])

  const [questionCount, setQuestionCount] = useState(
    Math.min(DEFAULT_EXAM_CONFIG.questionCount, maxAvailable),
  )
  const [durationMinutes, setDurationMinutes] = useState(
    DEFAULT_EXAM_CONFIG.durationMinutes,
  )
  const [passingPercentage, setPassingPercentage] = useState(
    DEFAULT_EXAM_CONFIG.passingPercentage,
  )

  const handleStartExam = () => {
    const config = {
      questionCount: Math.min(questionCount, maxAvailable),
      durationMinutes,
      passingPercentage,
    }
    saveExamDraft(courseId, {
      config,
      answers: {},
      currentIndex: 0,
      remainingSeconds:
        config.durationMinutes > 0 ? config.durationMinutes * 60 : null,
    })
    navigate(`/learning/${courseId}/exam/session`)
  }

  const handleResumeExam = () => {
    navigate(`/learning/${courseId}/exam/session`)
  }

  const handleDiscardAndStart = () => {
    clearExamDraft(courseId)
    handleStartExam()
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Course Examination"
        subtitle={course ? course.title : 'Distance Learning'}
        showBack
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Course Exam Header Card */}
        <Card variant="gradient" padding="lg" className="space-y-2">
          <Badge variant="navy" size="sm" className="bg-white/20 text-white">
            Online Examination
          </Badge>
          <h1 className="text-xl font-extrabold sm:text-2xl">
            {course?.title || 'Distance-Learning'} Examination
          </h1>
          <p className="text-xs leading-relaxed text-white/85 sm:text-sm">
            Take this examination when you feel sufficiently prepared after
            studying your course materials at your own pace.
          </p>
        </Card>

        {/* Active Draft Resume Banner */}
        {existingDraft && (
          <Card variant="tinted" className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-navy">
                Examination In Progress
              </p>
              <Badge variant="primary" size="sm">
                {Object.keys(existingDraft.answers || {}).length} answered
              </Badge>
            </div>
            <p className="text-xs text-navy/80">
              Your previous answers are saved locally so you will not lose your
              progress.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Play className="h-3.5 w-3.5 fill-current" />}
                onClick={handleResumeExam}
              >
                Resume Examination
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={handleDiscardAndStart}
              >
                Start Fresh
              </Button>
            </div>
          </Card>
        )}

        {/* Previous Result Summary */}
        {lastResult && (
          <Card className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-secondary">
                Most Recent Attempt
              </p>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-main">
                  Score: {lastResult.scorePercentage}%
                </span>
                <Badge
                  variant={lastResult.passed ? 'success' : 'warning'}
                  size="sm"
                  dot
                >
                  {lastResult.passed ? 'Passed' : 'Not Passed'}
                </Badge>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => navigate(`/learning/${courseId}/exam/result`)}
            >
              View Result
            </Button>
          </Card>
        )}

        {/* Examination Instructions */}
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-navy">
            <ClipboardList className="h-5 w-5 text-primary" />
            <h2 className="text-base font-bold">Examination Instructions</h2>
          </div>
          <ul className="space-y-2 text-xs leading-relaxed text-secondary sm:text-sm">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>
                Select one best answer for each multiple-choice question.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>
                Use Previous, Next, or the Question Navigation Grid to move
                freely between questions.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
              <span>
                Your selected answers are automatically saved locally to prevent
                accidental loss.
              </span>
            </li>
          </ul>
        </Card>

        {/* Configurable Examination Rules */}
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-navy">
              <Sliders className="h-4.5 w-4.5 text-primary" />
              <h2 className="text-base font-bold">
                Configurable Examination Settings
              </h2>
            </div>
            <Badge variant="neutral" size="sm">
              Configurable
            </Badge>
          </div>

          <div className="grid gap-3.5">
            <div>
              <label
                htmlFor="exam-question-count"
                className="mb-1.5 block text-xs font-semibold text-main"
              >
                Question Count
              </label>
              <select
                id="exam-question-count"
                value={questionCount}
                onChange={(e) => setQuestionCount(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-main focus:border-primary focus:outline-none"
              >
                {QUESTION_COUNT_OPTIONS.filter((n) => n <= maxAvailable).map(
                  (count) => (
                    <option key={count} value={count}>
                      {count} Questions
                    </option>
                  ),
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="exam-duration"
                className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-main"
              >
                <Clock className="h-3.5 w-3.5 text-primary" />
                <span>Duration</span>
              </label>
              <select
                id="exam-duration"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-main focus:border-primary focus:outline-none"
              >
                {DURATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="exam-passing"
                className="mb-1.5 block text-xs font-semibold text-main"
              >
                Passing Requirement
              </label>
              <select
                id="exam-passing"
                value={passingPercentage}
                onChange={(e) => setPassingPercentage(Number(e.target.value))}
                className="h-10 w-full rounded-xl border border-[#E2E8F0] bg-white px-3 text-sm text-main focus:border-primary focus:outline-none"
              >
                {PASSING_OPTIONS.map((pct) => (
                  <option key={pct} value={pct}>
                    {pct}% (Configurable)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-[11px] text-secondary">
            Note: Settings above are configurable for practice and do not
            represent official Trigenics® Academy examination rules.
          </p>
        </Card>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          leftIcon={<Play className="h-4 w-4 fill-current" />}
          onClick={handleStartExam}
        >
          Start Examination
        </Button>
      </main>
    </div>
  )
}
