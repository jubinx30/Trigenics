import { kneeCourse } from './knee'
import { lowerExtremitiesCourse } from './lowerExtremities'
import { midBodySpineCourse } from './midBodySpine'
import { shoulderCourse } from './shoulder'
import { upperExtremitiesCourse } from './upperExtremities'

export const allCourses = [
  upperExtremitiesCourse,
  lowerExtremitiesCourse,
  midBodySpineCourse,
  shoulderCourse,
  kneeCourse,
]

export const COURSE_CATEGORIES = [
  'All',
  'Upper Extremities',
  'Lower Extremities',
  'Mid-Body & Spine',
  'Shoulder',
  'Knee',
]

export function getCourseById(courseId) {
  return allCourses.find((course) => course.id === courseId || course.slug === courseId)
}
