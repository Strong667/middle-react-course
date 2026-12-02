import { useState } from 'react'
import { CourseCard } from './CourseCard.tsx'
import { courses } from './courses.ts'
import type { OnSelectCourse, SelectedCourseId } from './types.ts'

export default function App() {
  const [selectedId, setSelectedId] = useState<SelectedCourseId>(null)

  const handleSelect: OnSelectCourse = (id) => {
    setSelectedId((current) => (current === id ? null : id))
  }

  return (
    <main>
      <h1>Каталог курсов</h1>
      <p>Выбран: {selectedId ?? 'ничего'}</p>
      <div className="grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            selectedId={selectedId}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </main>
  )
}
