import { useState } from 'react'
import { applications } from './applications.ts'
import { applicationColumns, courseColumns } from './columns.tsx'
import { courses } from './courses.ts'
import { Table } from './Table.tsx'

export default function App() {
  const [courseRows, setCourseRows] = useState(courses)
  const [showApplications, setShowApplications] = useState(true)

  const rotate = () => {
    setCourseRows((rows) => [...rows.slice(1), ...rows.slice(0, 1)])
  }

  return (
    <main>
      <h1>Table&lt;T&gt;</h1>

      <h2>Курсы</h2>
      <button type="button" onClick={rotate}>
        Переставить строки
      </button>
      <Table rows={courseRows} getRowKey={(course) => course.id} columns={courseColumns} />

      <h2>Заявки</h2>
      <button type="button" onClick={() => setShowApplications((value) => !value)}>
        {showApplications ? 'Очистить' : 'Вернуть заявки'}
      </button>
      <Table
        rows={showApplications ? applications : []}
        getRowKey={(application) => application.id}
        columns={applicationColumns}
        emptyText="Заявок нет"
      />
    </main>
  )
}
