import { CourseCard } from './CourseCard.tsx'
import type { Course } from './types.ts'

const course: Course = {
  id: 'demo',
  title: 'Демо-курсс',
  category: 'frontend',
  seats: 3,
  version: 1,
}

export const validExample = (
  <CourseCard course={course} selectedId={null} onSelect={(id) => console.log(id)} />
)

// @ts-expect-error
export const wrongSelectedId = <CourseCard course={course} selectedId={42} onSelect={() => {}} />

// @ts-expect-error
export const missingOnSelect = <CourseCard course={course} selectedId="demo" />

const wrongCategory: Course = {
  ...course,
  // @ts-expect-error
  category: 'design',
}
export const wrongCategoryExample = (
  <CourseCard course={wrongCategory} selectedId={null} onSelect={() => {}} />
)
