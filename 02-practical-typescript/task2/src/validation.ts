import type { CourseFormErrors, CourseFormValues, ValidationResult } from './types.ts'

const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/

export function validateSeats(raw: string): string | null {
  const value = raw.trim()
  if (value === '') return 'Укажите количество мест'
  if (!NUMBER_PATTERN.test(value)) return 'Введите число'

  const seats = Number(value)
  if (!Number.isInteger(seats)) return 'Количество мест должно быть целым числом'
  if (seats < 0) return 'Количество мест не может быть меньше 0'
  return null
}

export function validateTitle(raw: string): string | null {
  return raw.trim() === '' ? 'Укажите название' : null
}

export function validateCourseForm(values: CourseFormValues): ValidationResult {
  const errors: CourseFormErrors = {}

  const titleError = validateTitle(values.title)
  if (titleError) errors.title = titleError

  const seatsError = validateSeats(values.seats)
  if (seatsError) errors.seats = seatsError

  if (errors.title || errors.seats) return { ok: false, errors }

  return {
    ok: true,
    value: { title: values.title.trim(), seats: Number(values.seats.trim()) },
  }
}
