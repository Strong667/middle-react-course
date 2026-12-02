import type { Check } from './ChecksList.tsx'
import { applyEdit, toPreview, type CourseEdit, type CoursePreview } from './courseEdit.ts'
import { courses } from './courses.ts'
import type { Equal, Expect } from './typeChecks.ts'
import type { Course } from './types.ts'

export type PreviewKeys = Expect<Equal<keyof CoursePreview, 'id' | 'title' | 'category'>>
export type EditKeys = Expect<Equal<keyof CourseEdit, 'title' | 'seats'>>
export type EditIsOptional = Expect<Equal<CourseEdit, { title?: string; seats?: number }>>

const source = courses[0]
if (!source) throw new Error('courses.json пуст')

export const original: Readonly<Course> = Object.freeze({ ...source })
const before = JSON.stringify(original)

export const titleEdited = applyEdit(original, { title: 'React-интерфейсы 2' })
export const seatsZero = applyEdit(original, { seats: 0 })
const bothEdited = applyEdit(original, { title: 'Новый курс', seats: 3 })
const emptyEdit = applyEdit(original, {})
export const preview = toPreview(original)

// @ts-expect-error
applyEdit(original, { id: 'other' })

// @ts-expect-error
applyEdit(original, { version: 2 })

const editWithId = { title: 'Подмена', id: 'other' }
// @ts-expect-error
applyEdit(original, editWithId)

// @ts-expect-error
applyEdit(original, { seats: '5' })

// @ts-expect-error
export const previewSeats = preview.seats

export function tryMutate(course: Readonly<Course>) {
  // @ts-expect-error
  course.title = 'Мутация'
}

export const checks: Check[] = [
  {
    name: 'applyEdit возвращает новый объект',
    ok: titleEdited !== original && seatsZero !== original && emptyEdit !== original,
  },
  {
    name: 'Исходный объект не изменился',
    ok: JSON.stringify(original) === before,
  },
  {
    name: 'title меняется, остальные поля остаются',
    ok:
      titleEdited.title === 'React-интерфейсы 2' &&
      titleEdited.seats === original.seats &&
      titleEdited.category === original.category,
  },
  {
    name: 'seats = 0 сохраняется как 0',
    ok: seatsZero.seats === 0 && seatsZero.title === original.title,
  },
  {
    name: 'Можно изменить title и seats одновременно',
    ok: bothEdited.title === 'Новый курс' && bothEdited.seats === 3,
  },
  {
    name: 'id и version всегда берутся из исходной записи',
    ok: [titleEdited, seatsZero, bothEdited, emptyEdit].every(
      (course) => course.id === original.id && course.version === original.version,
    ),
  },
  {
    name: 'Пустое изменение даёт равную копию',
    ok: JSON.stringify(emptyEdit) === before,
  },
  {
    name: 'CoursePreview содержит только id, title, category',
    ok: Object.keys(preview).join() === 'id,title,category',
  },
]
