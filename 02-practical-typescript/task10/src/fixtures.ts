import validCourses from './fixtures/courses.json'
import emptyCourses from './fixtures/empty-courses.json'
import invalidCourses from './fixtures/invalid-courses.json'

export const FIXTURE_NAMES = ['valid', 'empty', 'invalid'] as const

export type FixtureName = (typeof FIXTURE_NAMES)[number]

export const fixtureLabels: Record<FixtureName, string> = {
  valid: 'courses.json',
  empty: 'empty-courses.json',
  invalid: 'invalid-courses.json',
}

const fixtures: Record<FixtureName, unknown> = {
  valid: validCourses,
  empty: emptyCourses,
  invalid: invalidCourses,
}

export function readFixture(name: FixtureName): unknown {
  return structuredClone(fixtures[name])
}
