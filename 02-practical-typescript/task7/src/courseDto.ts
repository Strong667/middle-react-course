export type CourseDto = {
  course_id: string
  course_title: string
  seats_available: number
}

export type CourseModel = {
  id: string
  title: string
  seats: number
  available: boolean
}

export type ParseResult =
  | { ok: true; course: CourseModel }
  | { ok: false; errors: string[] }

function collectDtoErrors(value: unknown): string[] {
  if (typeof value !== 'object' || value === null) return ['запись должна быть объектом']

  const errors: string[] = []
  const id = 'course_id' in value ? value.course_id : undefined
  const title = 'course_title' in value ? value.course_title : undefined
  const seats = 'seats_available' in value ? value.seats_available : undefined

  if (typeof id !== 'string' || id === '') errors.push('course_id должен быть непустой строкой')
  if (typeof title !== 'string' || title === '') {
    errors.push('course_title должен быть непустой строкой')
  }
  if (typeof seats !== 'number' || !Number.isInteger(seats) || seats < 0) {
    errors.push('seats_available должен быть целым числом от 0')
  }
  return errors
}

export function isCourseDto(value: unknown): value is CourseDto {
  return collectDtoErrors(value).length === 0
}

export function toCourseModel(dto: Readonly<CourseDto>): CourseModel {
  return {
    id: dto.course_id,
    title: dto.course_title,
    seats: dto.seats_available,
    available: dto.seats_available > 0,
  }
}

export function parseCourse(value: unknown): ParseResult {
  if (isCourseDto(value)) return { ok: true, course: toCourseModel(value) }
  return { ok: false, errors: collectDtoErrors(value) }
}
