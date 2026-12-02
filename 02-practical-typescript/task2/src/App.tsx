import { useState } from 'react'
import { CourseCard } from './CourseCard.tsx'
import { CourseEditForm } from './CourseEditForm.tsx'
import { courses as initialCourses } from './courses.ts'
import type { Course, CourseUpdate, OnSelectCourse, SelectedCourseId } from './types.ts'

export default function App() {
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [selectedId, setSelectedId] = useState<SelectedCourseId>(null)

  const selectedCourse = courses.find((course) => course.id === selectedId) ?? null

  const handleSelect: OnSelectCourse = (id) => {
    setSelectedId((current) => (current === id ? null : id))
  }

  const handleSave = (id: Course['id'], update: CourseUpdate) => {
    setCourses((current) =>
      current.map((course) => (course.id === id ? { ...course, ...update } : course)),
    )
  }

  return (
    <main>
      <h1>Каталог курсов</h1>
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
      {selectedCourse ? (
        <CourseEditForm key={selectedCourse.id} course={selectedCourse} onSave={handleSave} />
      ) : (
        <p>Выберите курс для редактирования</p>
      )}
    </main>
  )
}
