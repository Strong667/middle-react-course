import { readFixture, type FixtureName } from './fixtures.ts'
import { validateCourses, type ValidationError } from './validateCourses.ts'
import type { Course } from './types.ts'

export type LoadState =
  | { status: 'error'; error: ValidationError }
  | { status: 'empty' }
  | { status: 'ready'; courses: Course[] }

export function loadCourses(name: FixtureName): LoadState {
  const result = validateCourses(readFixture(name))
  if (!result.ok) return { status: 'error', error: result.error }
  if (result.value.length === 0) return { status: 'empty' }
  return { status: 'ready', courses: result.value }
}
