import type { Course } from './types.ts'

type SelectionStatusProps = {
  courses: Course[]
  selectedId: string | null
  onReset: () => void
}

export function SelectionStatus({ courses, selectedId, onReset }: SelectionStatusProps) {
  if (selectedId === null) {
    return <p>Курс не выбран</p>
  }

  const course = courses.find((item) => item.id === selectedId)

  return (
    <p>
      Выбран: {course ? course.title : `неизвестный курс «${selectedId}»`}{' '}
      <button type="button" onClick={onReset}>
        Сбросить
      </button>
    </p>
  )
}
