export const COURSE_CATEGORIES = ['frontend', 'fullstack', 'quality'] as const

export type CourseCategory = (typeof COURSE_CATEGORIES)[number]

export type Course = {
  id: string
  title: string
  category: CourseCategory
  seats: number
  version: number
}
