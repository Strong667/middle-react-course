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

export type CourseDraft = {
  title: string
  seats: string
}

export type CourseDraftErrors = Partial<Record<keyof CourseDraft, string>>

export type DraftValidationResult =
  { ok: true; value: CourseUpdate } | { ok: false; errors: CourseDraftErrors }
