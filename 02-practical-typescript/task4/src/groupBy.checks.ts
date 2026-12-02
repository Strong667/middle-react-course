import { applications, type Application } from './applications.ts'
import type { Check } from './ChecksList.tsx'
import { courses } from './courses.ts'
import { groupBy } from './groupBy.ts'
import type { Equal, Expect } from './typeChecks.ts'
import type { Course } from './types.ts'

const frozenCourses = Object.freeze(courses.map((course) => Object.freeze({ ...course })))
const frozenApplications = Object.freeze(applications.map((item) => Object.freeze({ ...item })))

const coursesBefore = JSON.stringify(frozenCourses)
const applicationsBefore = JSON.stringify(frozenApplications)

export const coursesByCategory = groupBy(frozenCourses, (course) => course.category)
export const applicationsByStatus = groupBy(frozenApplications, (item) => item.status)
const emptyGroups = groupBy<Course>([], (course) => course.category)
const trickyKeys = groupBy(['constructor', 'toString', 'constructor'], (key) => key)

const plainCoursesByCategory = groupBy(courses, (course) => course.category)
const plainApplicationsByStatus = groupBy(applications, (item) => item.status)

export type PlainCourseGroupsType = Expect<
  Equal<typeof plainCoursesByCategory, Record<string, Course[]>>
>
export type PlainApplicationGroupsType = Expect<
  Equal<typeof plainApplicationsByStatus, Record<string, Application[]>>
>
export type FrozenCourseGroupsType = Expect<
  Equal<typeof coursesByCategory, Record<string, Readonly<Course>[]>>
>
export type FrozenApplicationGroupsType = Expect<
  Equal<typeof applicationsByStatus, Record<string, Readonly<Application>[]>>
>

// @ts-expect-error
export const wrongGroups: Record<string, Course[]> = plainApplicationsByStatus

// @ts-expect-error
groupBy(frozenCourses, (course) => course.seats)

export const firstApplicationStatus = applicationsByStatus.new?.[0]?.status

export const checks: Check[] = [
  {
    name: 'Курсы по category: frontend содержит react и typescript',
    ok: coursesByCategory.frontend?.map((course) => course.id).join() === 'react,typescript',
  },
  {
    name: 'Курсы по category: три группы frontend, fullstack, quality',
    ok: Object.keys(coursesByCategory).join() === 'frontend,fullstack,quality',
  },
  {
    name: 'Заявки по status: new содержит app-1 и app-3',
    ok: applicationsByStatus.new?.map((item) => item.id).join() === 'app-1,app-3',
  },
  {
    name: 'В группах лежат те же объекты, а не копии',
    ok: coursesByCategory.quality?.[0] === frozenCourses[3],
  },
  {
    name: 'Исходные массивы и объекты не изменились',
    ok:
      JSON.stringify(frozenCourses) === coursesBefore &&
      JSON.stringify(frozenApplications) === applicationsBefore,
  },
  {
    name: 'Без freeze результат такой же',
    ok: JSON.stringify(plainCoursesByCategory) === JSON.stringify(coursesByCategory),
  },
  {
    name: 'Пустой массив даёт пустой объект',
    ok: Object.keys(emptyGroups).length === 0,
  },
  {
    name: 'Ключи constructor и toString группируются как обычные строки',
    ok: trickyKeys.constructor?.length === 2 && trickyKeys.toString?.length === 1,
  },
]
