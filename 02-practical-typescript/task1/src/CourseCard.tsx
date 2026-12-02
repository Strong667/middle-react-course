import type { Course, OnSelectCourse, SelectedCourseId } from './types.ts'

export type CourseCardProps = {
  course: Course
  selectedId: SelectedCourseId
  onSelect: OnSelectCourse
}

export function CourseCard({ course, selectedId, onSelect }: CourseCardProps) {
  const isSelected = course.id === selectedId
  const hasSeats = course.seats > 0

  return (
    <article className={isSelected ? 'card card--selected' : 'card'}>
      <h2>{course.title}</h2>
      <p>Категория: {course.category}</p>
      <p>{hasSeats ? `Свободных мест: ${course.seats}` : 'Мест нет'}</p>
      <p>Версия: {course.version}</p>
      <button type="button" onClick={() => onSelect(course.id)} aria-pressed={isSelected}>
        {isSelected ? 'Выбран' : 'Выбрать'}
      </button>
    </article>
  )
}
