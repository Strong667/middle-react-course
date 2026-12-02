import { useState, type ChangeEvent, type FormEvent } from 'react'
import { toDraft, validateDraft } from './validation.ts'
import type { Course, CourseDraft, CourseDraftErrors, CourseUpdate } from './types.ts'

type CourseEditFormProps = {
  course: Course
  onSubmit: (id: Course['id'], update: CourseUpdate) => void
}

export function CourseEditForm({ course, onSubmit }: CourseEditFormProps) {
  const [draft, setDraft] = useState<CourseDraft>(() => toDraft(course))
  const [errors, setErrors] = useState<CourseDraftErrors>({})

  const handleChange = (field: keyof CourseDraft) => (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.currentTarget.value
    setDraft((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = validateDraft(draft)

    if (!result.ok) {
      setErrors(result.errors)
      return
    }

    setErrors({})
    setDraft(toDraft(result.value))
    onSubmit(course.id, result.value)
  }

  const handleCancel = () => {
    setDraft(toDraft(course))
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="form">
      <h2>Редактирование: {course.id}</h2>

      <label>
        Название
        <input name="title" value={draft.title} onChange={handleChange('title')} />
      </label>
      {errors.title && <p className="error">{errors.title}</p>}

      <label>
        Свободных мест
        <input
          name="seats"
          inputMode="numeric"
          value={draft.seats}
          onChange={handleChange('seats')}
        />
      </label>
      {errors.seats && <p className="error">{errors.seats}</p>}

      <div className="actions">
        <button type="submit">Сохранить</button>
        <button type="button" onClick={handleCancel}>
          Отменить
        </button>
      </div>
    </form>
  )
}
