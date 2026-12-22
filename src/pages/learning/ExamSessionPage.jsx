import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  LogOut,
  Send,
} from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { Badge } from '../../components/common/Badge'
import { Button } from '../../components/common/Button'
import { Card } from '../../components/common/Card'
import { getExamQuestionsForCourse } from '../../data/examQuestions'
import { cn } from '../../utils/cn'
import { getCourseWithState } from '../../utils/courseStorage'
import {
  calculateAndSaveExamResult,
  DEFAULT_EXAM_CONFIG,
  getExamDraft,
  saveExamDraft,
} from '../../utils/examStorage'

const OPTION_LETTERS = ['A', 'B', 'C', 'D']

function formatTimer(seconds) {
  const safe = Math.max(0, seconds)
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

/**
 * Distraction-free online examination interface with question navigation and optional timer.
 */
export function ExamSessionPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()

  const course = useMemo(() => getCourseWithState(courseId), [courseId])

  const [draft, setDraft] = useState(() => {
    const existing = getExamDraft(courseId)
    if (existing) return existing
    const initialConfig = DEFAULT_EXAM_CONFIG
    return saveExamDraft(courseId, {
      config: initialConfig,
      answers: {},
      currentIndex: 0,
      remainingSeconds:
        initialConfig.durationMinutes > 0
          ? initialConfig.durationMinutes * 60
          : null,
    })
  })

  const config = draft.config || DEFAULT_EXAM_CONFIG
  const questions = useMemo(
    () => getExamQuestionsForCourse(courseId, config.questionCount),
    [courseId, config.questionCount],
  )

  const currentIndex = Math.min(
    Math.max(0, draft.currentIndex || 0),
    Math.max(0, questions.length - 1),
  )
  const currentQuestion = questions[currentIndex]
  const answers = draft.answers || {}
  const answeredCount = questions.filter(
    (q) => typeof answers[q.id] === 'number',
  ).length
  const unansweredCount = questions.length - answeredCount

  const persistDraft = useCallback(
    (updater) => {
      setDraft((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater
        return saveExamDraft(courseId, next)
      })
    },
    [courseId],
  )

  // Countdown timer when duration is configured
  useEffect(() => {
    if (config.durationMinutes <= 0) return undefined

    const interval = setInterval(() => {
      setDraft((prev) => {
        const currentRemaining =
          typeof prev.remainingSeconds === 'number'
            ? prev.remainingSeconds
            : config.durationMinutes * 60

        if (currentRemaining <= 1) {
          clearInterval(interval)
          calculateAndSaveExamResult({
            courseId,
            questions,
            answers: prev.answers || {},
            config,
          })
          navigate(`/learning/${courseId}/exam/result`, { replace: true })
          return prev
        }

        const updated = {
          ...prev,
          remainingSeconds: currentRemaining - 1,
        }
        saveExamDraft(courseId, updated)
        return updated
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [config, courseId, navigate, questions])

  // Prevent accidental browser tab close while exam is active
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', handleBeforeUnload)
    return () => window.removeEventListener('beforeunload', handleBeforeUnload)
  }, [])

  const handleSelectOption = (optionIndex) => {
    if (!currentQuestion) return
    persistDraft((prev) => ({
      ...prev,
      answers: {
        ...(prev.answers || {}),
        [currentQuestion.id]: optionIndex,
      },
    }))
  }

  const goToQuestion = (index) => {
    persistDraft((prev) => ({
      ...prev,
      currentIndex: index,
    }))
  }

  const isLowTime =
    typeof draft.remainingSeconds === 'number' && draft.remainingSeconds < 60

  return (
    <div className="min-h-full flex-1 bg-app-bg flex flex-col">
      {/* Distraction-free Exam Header */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-navy sm:text-sm">
              {course?.title || 'Course'} Examination
            </p>
            <p className="text-[11px] text-secondary">
              Question {currentIndex + 1} of {questions.length}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {config.durationMinutes > 0 &&
              typeof draft.remainingSeconds === 'number' && (
                <div
                  aria-label="Remaining time"
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums',
                    isLowTime
                      ? 'bg-[#FEE2E2] text-[#B91C1C]'
                      : 'bg-light-blue text-navy',
                  )}
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>{formatTimer(draft.remainingSeconds)}</span>
                </div>
              )}

            <button
              type="button"
              onClick={() => navigate(`/learning/${courseId}/exam`)}
              className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-secondary hover:bg-surface-muted hover:text-main cursor-pointer"
              title="Exit and save answers"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save &amp; Exit</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl flex-1 space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Answered / Unanswered Status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="teal" size="sm" dot>
              {answeredCount} Answered
            </Badge>
            <Badge variant="neutral" size="sm">
              {unansweredCount} Unanswered
            </Badge>
          </div>
          <span className="text-xs font-medium text-secondary">
            Answers saved automatically
          </span>
        </div>

        {/* Active Question Card */}
        {currentQuestion && (
          <Card padding="lg" className="space-y-5">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <h1 className="text-base font-bold leading-snug text-main sm:text-lg">
                {currentQuestion.question}
              </h1>
            </div>

            <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
              {currentQuestion.options.map((optionText, idx) => {
                const selected = answers[currentQuestion.id] === idx
                return (
                  <button
                    key={optionText}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleSelectOption(idx)}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                      selected
                        ? 'border-primary bg-light-blue/70 shadow-xs'
                        : 'border-[#E2E8F0] bg-white hover:border-primary/40 hover:bg-app-bg',
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors',
                        selected
                          ? 'bg-primary text-white'
                          : 'bg-surface-muted text-secondary',
                      )}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span
                      className={cn(
                        'pt-0.5 text-sm leading-relaxed',
                        selected ? 'font-semibold text-navy' : 'text-main',
                      )}
                    >
                      {optionText}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Previous / Next Controls */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <Button
                variant="outline"
                size="md"
                disabled={currentIndex === 0}
                leftIcon={<ChevronLeft className="h-4 w-4" />}
                onClick={() => goToQuestion(currentIndex - 1)}
              >
                Previous
              </Button>

              {currentIndex < questions.length - 1 ? (
                <Button
                  variant="primary"
                  size="md"
                  rightIcon={<ChevronRight className="h-4 w-4" />}
                  onClick={() => goToQuestion(currentIndex + 1)}
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="gradient"
                  size="md"
                  rightIcon={<Send className="h-4 w-4" />}
                  onClick={() => navigate(`/learning/${courseId}/exam/confirm`)}
                >
                  Submit Examination
                </Button>
              )}
            </div>
          </Card>
        )}

        {/* Question Navigation Grid */}
        <Card className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-navy">
              Question Navigation
            </h2>
            <div className="flex items-center gap-3 text-[11px] text-secondary">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full bg-teal" />
                Answered
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-full border border-[#CBD5E1] bg-white" />
                Unanswered
              </span>
            </div>
          </div>

          <div className="grid grid-cols-6 gap-2 sm:grid-cols-8">
            {questions.map((q, idx) => {
              const isAnswered = typeof answers[q.id] === 'number'
              const isCurrent = idx === currentIndex
              return (
                <button
                  key={q.id}
                  type="button"
                  aria-label={`Go to question ${idx + 1}`}
                  onClick={() => goToQuestion(idx)}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-xl text-xs font-bold transition-all cursor-pointer',
                    isAnswered
                      ? 'bg-teal text-white'
                      : 'border border-[#CBD5E1] bg-white text-secondary hover:text-main',
                    isCurrent && 'ring-2 ring-navy ring-offset-2',
                  )}
                >
                  {idx + 1}
                </button>
              )
            })}
          </div>
        </Card>

        {/* Persistent Submit Action */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          rightIcon={<Send className="h-4 w-4" />}
          onClick={() => navigate(`/learning/${courseId}/exam/confirm`)}
        >
          Submit Examination
        </Button>
      </main>
    </div>
  )
}
