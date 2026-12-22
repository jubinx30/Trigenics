import { useMemo } from 'react'
import { AlertTriangle, ArrowLeft, CheckCircle2, Send } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { getExamQuestionsForCourse } from '../../data/examQuestions'
import { getCourseWithState } from '../../utils/courseStorage'
import {
  calculateAndSaveExamResult,
  DEFAULT_EXAM_CONFIG,
  getExamDraft,
  saveExamDraft,
} from '../../utils/examStorage'

/**
 * Confirmation screen before finalizing examination submission.
 */
export function ExamConfirmPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const course = useMemo(() => getCourseWithState(courseId), [courseId])
  const draft = useMemo(() => getExamDraft(courseId), [courseId])

  if (!draft) {
    return (
      <div className="min-h-svh bg-app-bg flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center space-y-4 py-8">
          <p className="text-sm text-secondary">
            No active examination session found.
          </p>
          <Button
            variant="primary"
            onClick={() => navigate(`/learning/${courseId}/exam`, { replace: true })}
          >
            Go to Examination Intro
          </Button>
        </Card>
      </div>
    )
  }

  const config = draft.config || DEFAULT_EXAM_CONFIG
  const questions = getExamQuestionsForCourse(courseId, config.questionCount)
  const answers = draft.answers || {}

  const answeredCount = questions.filter(
    (q) => typeof answers[q.id] === 'number',
  ).length
  const unansweredIndices = questions
    .map((q, idx) => (typeof answers[q.id] === 'number' ? null : idx))
    .filter((idx) => idx !== null)

  const handleJumpToQuestion = (index) => {
    saveExamDraft(courseId, {
      ...draft,
      currentIndex: index,
    })
    navigate(`/learning/${courseId}/exam/session`)
  }

  const handleConfirmSubmit = () => {
    calculateAndSaveExamResult({
      courseId,
      questions,
      answers,
      config,
    })
    navigate(`/learning/${courseId}/exam/result`, { replace: true })
  }

  return (
    <div className="min-h-full flex-1 bg-app-bg flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg space-y-5">
        <Card padding="lg" className="space-y-5">
          <div className="space-y-1.5 text-center">
            <Badge variant="primary" size="sm">
              {course?.title || 'Course'} Examination
            </Badge>
            <h1 className="text-xl font-extrabold text-navy sm:text-2xl">
              Submit Examination?
            </h1>
            <p className="text-xs text-secondary sm:text-sm">
              Review your answer summary before submitting. Once submitted, your
              score will be calculated.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-app-bg p-3">
              <p className="text-[11px] font-medium text-secondary">Total</p>
              <p className="mt-0.5 text-lg font-extrabold text-navy">
                {questions.length}
              </p>
            </div>
            <div className="rounded-xl bg-[#F0FDFA] p-3">
              <p className="text-[11px] font-medium text-[#0F766E]">Answered</p>
              <p className="mt-0.5 text-lg font-extrabold text-navy">
                {answeredCount}
              </p>
            </div>
            <div className="rounded-xl bg-[#FEF3C7]/60 p-3">
              <p className="text-[11px] font-medium text-[#B45309]">
                Unanswered
              </p>
              <p className="mt-0.5 text-lg font-extrabold text-navy">
                {unansweredIndices.length}
              </p>
            </div>
          </div>

          {unansweredIndices.length > 0 ? (
            <div className="rounded-2xl border border-[#FCD34D] bg-[#FFFBEB] p-3.5 space-y-2.5">
              <div className="flex items-start gap-2 text-xs font-medium text-[#92400E]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  You have {unansweredIndices.length} unanswered question
                  {unansweredIndices.length > 1 ? 's' : ''}. Tap a number below
                  to review before submitting:
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {unansweredIndices.map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleJumpToQuestion(idx)}
                    className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#92400E] border border-[#FCD34D] hover:bg-[#FEF3C7] cursor-pointer"
                  >
                    Q{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] px-3.5 py-3 text-xs font-medium text-[#0F766E]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>All questions have been answered. Ready to submit!</span>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              rightIcon={<Send className="h-4 w-4" />}
              onClick={handleConfirmSubmit}
            >
              Confirm &amp; Submit
            </Button>
            <Button
              variant="outline"
              size="md"
              fullWidth
              leftIcon={<ArrowLeft className="h-4 w-4" />}
              onClick={() => navigate(`/learning/${courseId}/exam/session`)}
            >
              Return to Examination
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
