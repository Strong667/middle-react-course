export const COURSE_CATEGORIES = ['frontend', 'fullstack', 'quality'] as const

export type CourseCategory = (typeof COURSE_CATEGORIES)[number]

export type Course = {
  id: string
  title: string
  category: CourseCategory
  seats: number
  version: number
}

export type SelectedCourseId = Course['id'] | null

export type OnSelectCourse = (id: Course['id']) => void

export type CourseUpdate = Pick<Course, 'title' | 'seats'>

export type CourseFormValues = {
  title: string
  seats: string
}

export type CourseFormErrors = Partial<Record<keyof CourseFormValues, string>>

export type ValidationResult =
  | { ok: true; value: CourseUpdate }
  | { ok: false; errors: CourseFormErrors }
