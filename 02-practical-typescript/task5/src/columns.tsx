import type { Application } from './applications.ts'
import type { Column } from './Table.tsx'
import type { Course } from './types.ts'

export const courseColumns: Column<Course>[] = [
  { id: 'title', title: 'Курс', render: (course) => course.title },
  { id: 'category', title: 'Категория', render: (course) => course.category },
  {
    id: 'seats',
    title: 'Места',
    render: (course) => (course.seats > 0 ? course.seats : 'нет мест'),
  },
  {
    id: 'note',
    title: 'Заметка',
    render: (course) => <input aria-label={`Заметка к ${course.id}`} />,
  },
]

const statusLabels: Record<Application['status'], string> = {
  new: 'Новая',
  approved: 'Одобрена',
  rejected: 'Отклонена',
}

export const applicationColumns: Column<Application>[] = [
  { id: 'id', title: 'Заявка', render: (application) => application.id },
  { id: 'status', title: 'Статус', render: (application) => statusLabels[application.status] },
]

export const wrongCourseColumn: Column<Course> = {
  id: 'status',
  title: 'Статус',
  // @ts-expect-error
  render: (course) => course.status,
}

// @ts-expect-error
export const wrongColumns: Column<Application>[] = courseColumns
