import type { Course, CourseDraft, CourseDraftErrors, DraftValidationResult } from './types.ts'

export const TITLE_MAX_LENGTH = 80

const NUMBER_PATTERN = /^-?\d+(\.\d+)?$/

export function toDraft(course: Pick<Course, 'title' | 'seats'>): CourseDraft {
  return { title: course.title, seats: String(course.seats) }
}

export function validateTitle(raw: string): string | null {
  const title = raw.trim()
  if (title.length === 0) return 'Укажите название'
  if (title.length > TITLE_MAX_LENGTH) {
    return `Название не длиннее ${TITLE_MAX_LENGTH} символов (сейчас ${title.length})`
  }
  return null
}

export function validateSeats(raw: string): string | null {
  const value = raw.trim()
  if (value === '') return 'Укажите количество мест'
  if (!NUMBER_PATTERN.test(value)) return 'Введите число'

  const seats = Number(value)
  if (!Number.isInteger(seats)) return 'Количество мест должно быть целым числом'
  if (seats < 0) return 'Количество мест не может быть меньше 0'
  return null
}

export function validateDraft(draft: CourseDraft): DraftValidationResult {
  const errors: CourseDraftErrors = {}

  const titleError = validateTitle(draft.title)
  if (titleError) errors.title = titleError

  const seatsError = validateSeats(draft.seats)
  if (seatsError) errors.seats = seatsError

  if (errors.title || errors.seats) return { ok: false, errors }

  return {
    ok: true,
    value: { title: draft.title.trim(), seats: Number(draft.seats.trim()) },
  }
}
