import rawCourses from './courses.json'
import { COURSE_CATEGORIES, type Course, type CourseCategory } from './types.ts'

const isCategory = (value: unknown): value is CourseCategory =>
  COURSE_CATEGORIES.some((category) => category === value)

const isCourse = (value: unknown): value is Course => {
  if (typeof value !== 'object' || value === null) return false
  if (!('id' in value) || !('title' in value) || !('category' in value)) return false
  if (!('seats' in value) || !('version' in value)) return false

  return (
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    isCategory(value.category) &&
    Number.isInteger(value.seats) &&
    typeof value.seats === 'number' &&
    value.seats >= 0 &&
    Number.isInteger(value.version) &&
    typeof value.version === 'number' &&
    value.version >= 1
  )
}

const parseCourses = (data: unknown): Course[] => {
  if (!Array.isArray(data)) throw new Error('courses.json: ожидается массив')
  const courses: unknown[] = data
  return courses.map((item, index) => {
    if (!isCourse(item)) throw new Error(`courses.json: неверная запись #${index}`)
    return item
  })
}

export const courses: Course[] = parseCourses(rawCourses)
