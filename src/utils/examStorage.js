const EXAM_DRAFT_KEY = 'trigenics_exam_drafts'
const EXAM_RESULTS_KEY = 'trigenics_exam_results'

export const DEFAULT_EXAM_CONFIG = {
  questionCount: 6,
  durationMinutes: 15, // 0 means Untimed
  passingPercentage: 70, // Configurable demo threshold
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function getExamDraft(courseId) {
  const all = readJson(EXAM_DRAFT_KEY, {})
  return all[courseId] || null
}

export function saveExamDraft(courseId, draft) {
  const all = readJson(EXAM_DRAFT_KEY, {})
  all[courseId] = {
    ...draft,
    updatedAt: new Date().toISOString(),
  }
  writeJson(EXAM_DRAFT_KEY, all)
  return all[courseId]
}

export function clearExamDraft(courseId) {
  const all = readJson(EXAM_DRAFT_KEY, {})
  delete all[courseId]
  writeJson(EXAM_DRAFT_KEY, all)
}

export function getExamResult(courseId) {
  const all = readJson(EXAM_RESULTS_KEY, {})
  return all[courseId] || null
}

export function calculateAndSaveExamResult({
  courseId,
  questions,
  answers,
  config,
}) {
  let correctCount = 0
  questions.forEach((q) => {
    if (answers[q.id] === q.correctIndex) {
      correctCount += 1
    }
  })

  const totalQuestions = questions.length
  const incorrectCount = totalQuestions - correctCount
  const scorePercentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0
  const passed = scorePercentage >= config.passingPercentage

  const result = {
    courseId,
    totalQuestions,
    correctCount,
    incorrectCount,
    scorePercentage,
    passed,
    passingPercentage: config.passingPercentage,
    durationMinutes: config.durationMinutes,
    submittedAt: new Date().toISOString(),
  }

  const all = readJson(EXAM_RESULTS_KEY, {})
  all[courseId] = result
  writeJson(EXAM_RESULTS_KEY, all)
  clearExamDraft(courseId)

  return result
}
