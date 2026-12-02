import { ChecksList } from './ChecksList.tsx'
import { checks, invalidResults, models } from './courseDto.checks.ts'
import { CourseList } from './CourseList.tsx'

export default function App() {
  return (
    <main>
      <h1>DTO → модель интерфейса</h1>
      <ChecksList checks={checks} />
      <h2>Курсы (UI получает только CourseModel)</h2>
      <CourseList courses={models} />
      <h2>Отклонённые записи</h2>
      <ul>
        {invalidResults.map(({ index, result }) => (
          <li key={index}>
            #{index}: {result.ok ? 'принята' : result.errors.join('; ')}
          </li>
        ))}
      </ul>
    </main>
  )
}
