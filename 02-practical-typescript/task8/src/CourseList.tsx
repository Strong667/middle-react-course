import type { Course } from './types.ts'

export function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          {course.title} ({course.category}) — мест: {course.seats}
        </li>
      ))}
    </ul>
  )
}
