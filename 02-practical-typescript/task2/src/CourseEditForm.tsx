import { useState, type ChangeEvent, type FormEvent } from 'react'
import { validateCourseForm } from './validation.ts'
import type { Course, CourseFormErrors, CourseFormValues, CourseUpdate } from './types.ts'

type CourseEditFormProps = {
  course: Course
  onSave: (id: Course['id'], update: CourseUpdate) => void
}

export function CourseEditForm({ course, onSave }: CourseEditFormProps) {
  const [values, setValues] = useState<CourseFormValues>({
    title: course.title,
    seats: String(course.seats),
  })
  const [errors, setErrors] = useState<CourseFormErrors>({})
  const [saved, setSaved] = useState(false)

  const handleTitleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const title = event.currentTarget.value
    setValues((current) => ({ ...current, title }))
    setSaved(false)
  }

  const handleSeatsChange = (event: ChangeEvent<HTMLInputElement>) => {
    const seats = event.currentTarget.value
    setValues((current) => ({ ...current, seats }))
    setSaved(false)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = validateCourseForm(values)

    if (!result.ok) {
      setErrors(result.errors)
      setSaved(false)
      return
    }

    setErrors({})
    onSave(course.id, result.value)
    setSaved(true)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="form">
      <h2>Редактирование: {course.id}</h2>

      <label>
        Название
        <input name="title" value={values.title} onChange={handleTitleChange} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}

      <label>
        Свободных мест
        <input name="seats" inputMode="numeric" value={values.seats} onChange={handleSeatsChange} />
      </label>
      {errors.seats && <p className="error">{errors.seats}</p>}

      <button type="submit">Сохранить</button>
      {saved && <p className="success">Сохранено</p>}
    </form>
  )
}
