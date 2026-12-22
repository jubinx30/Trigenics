import { getStudyResourcesForCourse } from '../data/studyMaterials'

const STUDY_STATE_KEY = 'trigenics_study_progress'
const COURSE_STORAGE_KEY = 'trigenics_course_enrollments'

function readAllStudyState() {
  try {
    const raw = localStorage.getItem(STUDY_STATE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

function writeAllStudyState(state) {
  localStorage.setItem(STUDY_STATE_KEY, JSON.stringify(state))
}

function syncCourseEnrollmentProgress(courseId, progressPercent) {
  try {
    const raw = localStorage.getItem(COURSE_STORAGE_KEY)
    const enrollments = raw ? JSON.parse(raw) : {}
    const existing = enrollments[courseId] || {}
    enrollments[courseId] = {
      ...existing,
      enrolled: true,
      status: progressPercent >= 100 ? 'Completed' : 'In Progress',
      progress: progressPercent,
    }
    localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(enrollments))
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export function getCourseStudyState(courseId) {
  const all = readAllStudyState()
  const existing = all[courseId] || {
    completedIds: [],
    bookmarkedIds: [],
    lastStudied: null,
  }
  return existing
}

export function getCourseProgressSummary(courseId) {
  const resources = getStudyResourcesForCourse(courseId)
  const state = getCourseStudyState(courseId)
  const completedSet = new Set(state.completedIds || [])
  const bookmarkedSet = new Set(state.bookmarkedIds || [])

  const completedMaterials = resources.filter((r) => completedSet.has(r.id))
  const remainingMaterials = resources.filter((r) => !completedSet.has(r.id))
  const percentage =
    resources.length > 0
      ? Math.round((completedMaterials.length / resources.length) * 100)
      : 0

  return {
    resources,
    completedMaterials,
    remainingMaterials,
    completedSet,
    bookmarkedSet,
    percentage,
    lastStudied: state.lastStudied,
  }
}

export function recordLastStudied(courseId, resource) {
  const all = readAllStudyState()
  const current = getCourseStudyState(courseId)
  all[courseId] = {
    ...current,
    lastStudied: {
      resourceId: resource.id,
      title: resource.title,
      type: resource.type,
      studiedAt: new Date().toISOString(),
    },
  }
  writeAllStudyState(all)
  return all[courseId]
}

export function toggleResourceCompleted(courseId, resourceId) {
  const all = readAllStudyState()
  const current = getCourseStudyState(courseId)
  const set = new Set(current.completedIds || [])

  if (set.has(resourceId)) {
    set.delete(resourceId)
  } else {
    set.add(resourceId)
  }

  const nextCompleted = Array.from(set)
  all[courseId] = {
    ...current,
    completedIds: nextCompleted,
  }
  writeAllStudyState(all)

  const resources = getStudyResourcesForCourse(courseId)
  const nextPercent =
    resources.length > 0
      ? Math.round((nextCompleted.length / resources.length) * 100)
      : 0
  syncCourseEnrollmentProgress(courseId, nextPercent)

  return getCourseProgressSummary(courseId)
}

export function toggleResourceBookmark(courseId, resourceId) {
  const all = readAllStudyState()
  const current = getCourseStudyState(courseId)
  const set = new Set(current.bookmarkedIds || [])

  if (set.has(resourceId)) {
    set.delete(resourceId)
  } else {
    set.add(resourceId)
  }

  all[courseId] = {
    ...current,
    bookmarkedIds: Array.from(set),
  }
  writeAllStudyState(all)
  return getCourseProgressSummary(courseId)
}
