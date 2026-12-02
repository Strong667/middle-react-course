import { useState } from 'react'
import { CourseCard } from './CourseCard.tsx'
import { CourseEditForm } from './CourseEditForm.tsx'
import { courses as initialCourses } from './courses.ts'
import type { Course, CourseUpdate, OnSelectCourse, SelectedCourseId } from './types.ts'

type SubmittedPayload = {
  id: Course['id']
  update: CourseUpdate
}

export default function App() {
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [selectedId, setSelectedId] = useState<SelectedCourseId>(null)
  const [lastPayload, setLastPayload] = useState<SubmittedPayload | null>(null)

  const selectedCourse = courses.find((course) => course.id === selectedId) ?? null

  const handleSelect: OnSelectCourse = (id) => {
    setSelectedId((current) => (current === id ? null : id))
  }

  const handleSubmit = (id: Course['id'], update: CourseUpdate) => {
    setLastPayload({ id, update })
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
        <CourseEditForm key={selectedCourse.id} course={selectedCourse} onSubmit={handleSubmit} />
      ) : (
        <p>Выберите курс для редактирования</p>
      )}
      {lastPayload && (
        <p className="payload">
          Последний submit: <code>{JSON.stringify(lastPayload)}</code>, typeof seats ={' '}
          <code>{typeof lastPayload.update.seats}</code>
        </p>
      )}
    </main>
  )
}
