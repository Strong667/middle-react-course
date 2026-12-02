import type { CourseDraft, CourseUpdate } from './types.ts'

const draft: CourseDraft = { title: 'React-интерфейсы', seats: '5' }

// @ts-expect-error
export const draftAsUpdate: CourseUpdate = draft

export const validUpdate: CourseUpdate = { title: draft.title, seats: 5 }
