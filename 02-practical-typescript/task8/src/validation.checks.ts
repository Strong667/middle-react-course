import type { Check } from './ChecksList.tsx'
import rawCourses from './courses.json'
import rawInvalidCourses from './invalid-courses.json'
import { validateCourses, type ValidationResult } from './validateCourses.ts'
import type { Course } from './types.ts'

const validInput: unknown = rawCourses
const invalidInput: unknown = rawInvalidCourses

export const validResult = validateCourses(validInput)
export const invalidResult = validateCourses(invalidInput)

const base = { id: 'x', title: 'Курс', category: 'frontend', seats: 1, version: 1 }

const errorPath = (result: ValidationResult<Course[]>) => (result.ok ? null : result.error.path)

export const edgeCases: { name: string; input: unknown; expectedPath: string }[] = [
  { name: 'не массив', input: { courses: [] }, expectedPath: '$' },
  { name: 'запись не объект', input: [base, 'react'], expectedPath: '$[1]' },
  { name: 'нет поля id', input: [{ ...base, id: undefined }], expectedPath: '$[0].id' },
  { name: 'title из пробелов', input: [{ ...base, title: '   ' }], expectedPath: '$[0].title' },
  {
    name: 'неизвестная category',
    input: [{ ...base, category: 'design' }],
    expectedPath: '$[0].category',
  },
  { name: 'дробные seats', input: [{ ...base, seats: 1.5 }], expectedPath: '$[0].seats' },
  { name: 'seats строкой "5"', input: [{ ...base, seats: '5' }], expectedPath: '$[0].seats' },
  { name: 'version = 0', input: [base, { ...base, version: 0 }], expectedPath: '$[1].version' },
]

export const edgeResults = edgeCases.map((edge) => ({
  ...edge,
  result: validateCourses(edge.input),
}))

// @ts-expect-error
export const uncheckedCourses: Course[] = validInput

export const checks: Check[] = [
  {
    name: 'courses.json валиден: 4 курса',
    ok: validResult.ok && validResult.value.length === 4,
  },
  {
    name: 'invalid-courses.json отклонён на $[0].title',
    ok: errorPath(invalidResult) === '$[0].title',
  },
  {
    name: 'Пустой массив валиден и даёт пустой список',
    ok: (() => {
      const result = validateCourses([])
      return result.ok && result.value.length === 0
    })(),
  },
  {
    name: 'Лишние поля во входе не попадают в Course',
    ok: (() => {
      const result = validateCourses([{ ...base, extra: true }])
      return (
        result.ok && Object.keys(result.value[0] ?? {}).join() === 'id,title,category,seats,version'
      )
    })(),
  },
  ...edgeResults.map((edge) => ({
    name: `${edge.name} → ${edge.expectedPath}`,
    ok: errorPath(edge.result) === edge.expectedPath,
  })),
]
