import type { Check } from './ChecksList.tsx'
import { parseCourse, toCourseModel, type CourseDto, type CourseModel } from './courseDto.ts'
import rawDtos from './courses-dto.json'
import rawInvalidDtos from './invalid-courses-dto.json'

const parsed = rawDtos.map(parseCourse)
export const models: CourseModel[] = parsed.flatMap((result) => (result.ok ? [result.course] : []))

export const invalidResults = rawInvalidDtos.map((value, index) => ({
  index,
  result: parseCourse(value),
}))

const zeroDto: CourseDto = Object.freeze({
  course_id: 'typescript',
  course_title: 'Типизация данных',
  seats_available: 0,
})
const eightDto: CourseDto = Object.freeze({
  course_id: 'next',
  course_title: 'Серверный rendering',
  seats_available: 8,
})
const eightBefore = JSON.stringify(eightDto)

const zeroModel = toCourseModel(zeroDto)
const eightModel = toCourseModel(eightDto)
const eightModelAgain = toCourseModel(eightDto)

// @ts-expect-error
toCourseModel({ id: 'next', title: 'Серверный rendering', seats: 8 })

// @ts-expect-error
export const leakedDtoField = eightModel.course_title

export const checks: Check[] = [
  {
    name: 'Все 4 записи courses-dto.json валидны и преобразованы',
    ok: parsed.every((result) => result.ok) && models.length === 4,
  },
  {
    name: 'seats = 0 → available = false',
    ok: zeroModel.seats === 0 && zeroModel.available === false,
  },
  {
    name: 'seats = 8 → available = true',
    ok: eightModel.seats === 8 && eightModel.available === true,
  },
  {
    name: 'Два преобразования одного DTO дают эквивалентные модели',
    ok:
      eightModel !== eightModelAgain &&
      JSON.stringify(eightModel) === JSON.stringify(eightModelAgain),
  },
  {
    name: 'DTO после преобразований не изменился',
    ok: JSON.stringify(eightDto) === eightBefore,
  },
  {
    name: 'Обе повреждённые записи отклонены',
    ok: invalidResults.every(({ result }) => !result.ok),
  },
  {
    name: 'В модели нет полей DTO',
    ok: Object.keys(eightModel).join() === 'id,title,seats,available',
  },
]
