import { CourseDashboard } from './CourseDashboard.tsx'
import { readFixture } from './fixtures.ts'
import { Table } from './Table.tsx'
import type { Course } from './types.ts'

const raw = readFixture('valid')
const getRowKey = (row: Course) => row.id

// @ts-expect-error
export const uncheckedDashboard = <CourseDashboard initialCourses={raw} />

// @ts-expect-error
export const uncheckedTable = <Table rows={raw} getRowKey={getRowKey} columns={[]} />

// @ts-expect-error
export const uncheckedCourse: Course = raw
