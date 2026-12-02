import { useState } from 'react'
import { CourseEditForm } from './CourseEditForm.tsx'
import { Table, type Column } from './Table.tsx'
import type { Course, CourseUpdate } from './types.ts'

export function CourseDashboard({ initialCourses }: { initialCourses: Course[] }) {
  const [courses, setCourses] = useState<Course[]>(initialCourses)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedCourse = courses.find((course) => course.id === selectedId) ?? null

  const handleSubmit = (id: Course['id'], update: CourseUpdate) => {
    setCourses((current) =>
      current.map((course) => (course.id === id ? { ...course, ...update } : course)),
    )
  }

  const columns: Column<Course>[] = [
    { id: 'title', title: 'Курс', render: (course) => course.title },
    { id: 'category', title: 'Категория', render: (course) => course.category },
    {
      id: 'seats',
      title: 'Места',
      render: (course) => (course.seats > 0 ? course.seats : 'нет мест'),
    },
    { id: 'version', title: 'Версия', render: (course) => course.version },
    {
      id: 'edit',
      title: '',
      render: (course) => (
        <button
          type="button"
          onClick={() => setSelectedId(course.id)}
          disabled={course.id === selectedId}
        >
          {course.id === selectedId ? 'Редактируется' : 'Редактировать'}
        </button>
      ),
    },
  ]

  return (
    <>
      <Table rows={courses} getRowKey={(course) => course.id} columns={columns} />
      {selectedCourse === null ? (
        <p>Выберите курс для редактирования</p>
      ) : (
        <CourseEditForm key={selectedCourse.id} course={selectedCourse} onSubmit={handleSubmit} />
      )}
    </>
  )
}
