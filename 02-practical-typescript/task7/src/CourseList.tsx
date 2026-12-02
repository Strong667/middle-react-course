import type { CourseModel } from './courseDto.ts'

export function CourseList({ courses }: { courses: CourseModel[] }) {
  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>
          {course.title} — {course.available ? `свободно мест: ${course.seats}` : 'мест нет'}
        </li>
      ))}
    </ul>
  )
}
