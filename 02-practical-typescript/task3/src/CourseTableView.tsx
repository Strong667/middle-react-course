import { SelectionStatus } from './SelectionStatus.tsx'
import { useSelection } from './useSelection.ts'
import type { Course } from './types.ts'

export function CourseTableView({ courses }: { courses: Course[] }) {
  const selection = useSelection()

  return (
    <section>
      <h2>Таблица</h2>
      <SelectionStatus
        courses={courses}
        selectedId={selection.selectedId}
        onReset={selection.reset}
      />
      <table>
        <thead>
          <tr>
            <th>Курс</th>
            <th>Категория</th>
            <th>Места</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => {
            const isSelected = course.id === selection.selectedId
            return (
              <tr key={course.id} className={isSelected ? 'row--selected' : undefined}>
                <td>{course.title}</td>
                <td>{course.category}</td>
                <td>{course.seats}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => selection.select(course.id)}
                    aria-pressed={isSelected}
                  >
                    {isSelected ? 'Выбран' : 'Выбрать'}
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}
