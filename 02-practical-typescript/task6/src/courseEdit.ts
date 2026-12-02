import type { Course } from './types.ts'

export type CoursePreview = Pick<Course, 'id' | 'title' | 'category'>

export type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>>

type ForbiddenEditFields = {
  [Key in Exclude<keyof Course, keyof CourseEdit>]?: never
}

export type AllowedCourseEdit = CourseEdit & ForbiddenEditFields

export function toPreview(course: Readonly<Course>): CoursePreview {
  return { id: course.id, title: course.title, category: course.category }
}

export function applyEdit(course: Readonly<Course>, edit: AllowedCourseEdit): Course {
  return {
    ...course,
    title: edit.title ?? course.title,
    seats: edit.seats ?? course.seats,
  }
}
