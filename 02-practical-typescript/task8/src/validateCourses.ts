import { COURSE_CATEGORIES, type Course, type CourseCategory } from './types.ts'

export type ValidationError = {
  path: string
  message: string
}

export type ValidationResult<T> = { ok: true; value: T } | { ok: false; error: ValidationError }

const fail = (path: string, message: string): { ok: false; error: ValidationError } => ({
  ok: false,
  error: { path, message },
})

function describe(value: unknown): string {
  if (value === undefined) return 'поле отсутствует'
  if (value === null) return 'получено null'
  if (Array.isArray(value)) return 'получен массив'
  if (typeof value === 'string') return `получена строка "${value}"`
  if (typeof value === 'number') return `получено число ${value}`
  if (typeof value === 'object') return 'получен объект'
  return `получен тип ${typeof value}`
}

const isCategory = (value: unknown): value is CourseCategory =>
  COURSE_CATEGORIES.some((category) => category === value)

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== ''

const isIntegerFrom = (value: unknown, min: number): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= min

export function validateCourse(value: unknown, path: string): ValidationResult<Course> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return fail(path, `ожидался объект курса, ${describe(value)}`)
  }

  const id = 'id' in value ? value.id : undefined
  const title = 'title' in value ? value.title : undefined
  const category = 'category' in value ? value.category : undefined
  const seats = 'seats' in value ? value.seats : undefined
  const version = 'version' in value ? value.version : undefined

  if (!isNonEmptyString(id)) {
    return fail(`${path}.id`, `id должен быть непустой строкой, ${describe(id)}`)
  }
  if (!isNonEmptyString(title)) {
    return fail(`${path}.title`, `title должен быть непустой строкой, ${describe(title)}`)
  }
  if (!isCategory(category)) {
    const allowed = COURSE_CATEGORIES.join(', ')
    return fail(
      `${path}.category`,
      `category должна быть одной из: ${allowed}; ${describe(category)}`,
    )
  }
  if (!isIntegerFrom(seats, 0)) {
    return fail(`${path}.seats`, `seats должно быть целым числом от 0, ${describe(seats)}`)
  }
  if (!isIntegerFrom(version, 1)) {
    return fail(`${path}.version`, `version должна быть целым числом от 1, ${describe(version)}`)
  }

  return { ok: true, value: { id, title, category, seats, version } }
}

export function validateCourses(input: unknown): ValidationResult<Course[]> {
  if (!Array.isArray(input)) {
    return fail('$', `ожидался массив курсов, ${describe(input)}`)
  }

  const items: unknown[] = input
  const courses: Course[] = []

  for (const [index, item] of items.entries()) {
    const result = validateCourse(item, `$[${index}]`)
    if (!result.ok) return result
    courses.push(result.value)
  }

  return { ok: true, value: courses }
}
