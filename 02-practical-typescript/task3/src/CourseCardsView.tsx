import { CourseCard } from './CourseCard.tsx'
import { SelectionStatus } from './SelectionStatus.tsx'
import { useSelection } from './useSelection.ts'
import type { Course } from './types.ts'

export function CourseCardsView({ courses }: { courses: Course[] }) {
  const { selectedId, select, reset } = useSelection()

  return (
    <section>
      <h2>Карточки</h2>
      <SelectionStatus courses={courses} selectedId={selectedId} onReset={reset} />
      <div className="grid">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} selectedId={selectedId} onSelect={select} />
        ))}
      </div>
    </section>
  )
}
