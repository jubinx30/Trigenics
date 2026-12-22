import { allCourses } from '../data/courses'

const COURSE_STORAGE_KEY = 'trigenics_course_enrollments'

function readEnrollments() {
  try {
    const raw = localStorage.getItem(COURSE_STORAGE_KEY)
    return raw ? JSON.parse(raw) : {}
  } catch {
    return {}
  }
}

/**
 * Returns all courses merged with persisted enrollment/progress state.
 */
export function getCoursesWithState() {
  const saved = readEnrollments()
  return allCourses.map((course) => {
    const override = saved[course.id]
    if (!override) return course
    return {
      ...course,
      enrolled: override.enrolled ?? course.enrolled,
      status: override.status ?? course.status,
      progress: override.progress ?? course.progress,
    }
  })
}

/**
 * Returns a single course by id/slug merged with persisted state.
 */
export function getCourseWithState(courseId) {
  return getCoursesWithState().find(
    (c) => c.id === courseId || c.slug === courseId,
  )
}

/**
 * Marks a course as enrolled / In Progress in localStorage.
 */
export function enrollInCourse(courseId) {
  const saved = readEnrollments()
  const existing = saved[courseId]
  saved[courseId] = {
    enrolled: true,
    status: 'In Progress',
    progress: existing?.progress ?? 10,
  }
  localStorage.setItem(COURSE_STORAGE_KEY, JSON.stringify(saved))
  return getCourseWithState(courseId)
}
