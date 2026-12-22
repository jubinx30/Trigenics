import { useMemo } from 'react'
import {
  Award,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { ProgressBar } from '../../components/common/ProgressBar'
import { PageHeader } from '../../components/layout/PageHeader'
import { getCourseWithState } from '../../utils/courseStorage'
import { getExamResult } from '../../utils/examStorage'

/**
 * Displays examination score, pass/fail status, summary, and RTP® eligibility notice.
 */
export function ExamResultPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const course = useMemo(() => getCourseWithState(courseId), [courseId])
  const result = useMemo(() => getExamResult(courseId), [courseId])

  if (!result) {
    return (
      <div className="min-h-full">
        <PageHeader title="Examination Result" showBack />
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="py-8 text-center space-y-4">
            <p className="text-sm text-secondary">
              No examination result recorded for this course yet.
            </p>
            <Button
              variant="primary"
              onClick={() => navigate(`/learning/${courseId}/exam`)}
            >
              Go to Examination Intro
            </Button>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Examination Result"
        subtitle={course?.title || 'Distance Learning'}
        showBack
      />

      <main className="mx-auto max-w-3xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Main Result Hero Card */}
        <Card padding="lg" className="space-y-5 text-center">
          <div className="flex flex-col items-center gap-3">
            <div
              className={
                result.passed
                  ? 'flex h-20 w-20 items-center justify-center rounded-full bg-[#DCFCE7] text-[#16A34A]'
                  : 'flex h-20 w-20 items-center justify-center rounded-full bg-[#FEF3C7] text-[#D97706]'
              }
            >
              {result.passed ? (
                <CheckCircle2 className="h-10 w-10" />
              ) : (
                <XCircle className="h-10 w-10" />
              )}
            </div>

            <Badge
              variant={result.passed ? 'success' : 'warning'}
              size="md"
              dot
            >
              {result.passed ? 'Passed' : 'Not Passed'}
            </Badge>

            <h1 className="text-3xl font-extrabold text-navy tabular-nums">
              {result.scorePercentage}%
            </h1>

            <p className="max-w-md text-xs leading-relaxed text-secondary sm:text-sm">
              {result.passed
                ? `Congratulations! You met the configured ${result.passingPercentage}% passing requirement for the ${course?.title || ''} examination.`
                : `You scored ${result.scorePercentage}%, which is below the configured ${result.passingPercentage}% requirement. Review your study materials and try again when ready.`}
            </p>
          </div>

          <ProgressBar
            value={result.scorePercentage}
            label="Examination Score"
            showValue
            tone={result.passed ? 'teal' : 'primary'}
          />

          <div className="grid grid-cols-2 gap-3 pt-1 text-left">
            <div className="rounded-xl bg-[#F0FDFA] p-3.5 border border-[#CCFBF1]">
              <p className="text-xs font-medium text-[#0F766E]">
                Correct Answers
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-navy">
                {result.correctCount}
              </p>
            </div>
            <div className="rounded-xl bg-[#FEF2F2] p-3.5 border border-[#FECACA]">
              <p className="text-xs font-medium text-[#B91C1C]">
                Incorrect Answers
              </p>
              <p className="mt-0.5 text-xl font-extrabold text-navy">
                {result.incorrectCount}
              </p>
            </div>
          </div>
        </Card>

        {/* Successful Examination RTP® Eligibility Notice */}
        {result.passed && (
          <Card variant="tinted" className="space-y-3">
            <div className="flex items-center gap-2 text-navy">
              <Award className="h-5 w-5 text-[#D4AF37]" />
              <h2 className="text-base font-bold">
                RTP® Designation Eligibility
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-navy/85 sm:text-sm">
              You have successfully completed the examination and are eligible
              for the Registered Trigenics Practitioner® (RTP®) designation.
            </p>
            <Button
              variant="primary"
              size="md"
              fullWidth
              leftIcon={<Award className="h-4 w-4" />}
              onClick={() => navigate(`/certifications/${courseId}/success`)}
            >
              View RTP® Certification
            </Button>
          </Card>
        )}

        {/* Result Summary & Next Steps */}
        <Card className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-base font-bold text-main">Next Steps</h2>
            <p className="text-xs text-secondary sm:text-sm">
              {result.passed
                ? 'Continue exploring additional Trigenics® distance-learning courses or revisit your study materials anytime.'
                : 'Take time to review your course materials at your own pace, then return whenever you feel prepared to retake the examination.'}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <Button
              variant="primary"
              size="md"
              fullWidth
              leftIcon={<BookOpen className="h-4 w-4" />}
              onClick={() => navigate(`/learning/${courseId}/study`)}
            >
              Back to Study Overview
            </Button>
            <Button
              variant="secondary"
              size="md"
              fullWidth
              leftIcon={<RotateCcw className="h-4 w-4" />}
              onClick={() => navigate(`/learning/${courseId}/exam`)}
            >
              {result.passed ? 'View Exam Options' : 'Retake Examination'}
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
