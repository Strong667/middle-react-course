import { ChecksList } from './ChecksList.tsx'
import { CourseList } from './CourseList.tsx'
import { checks, edgeResults, invalidResult, validResult } from './validation.checks.ts'
import type { ValidationResult } from './validateCourses.ts'
import type { Course } from './types.ts'

function FixtureResult({ name, result }: { name: string; result: ValidationResult<Course[]> }) {
  return (
    <section>
      <h2>{name}</h2>
      {result.ok ? (
        <CourseList courses={result.value} />
      ) : (
        <p className="fail">
          Данные отклонены. <code>{result.error.path}</code>: {result.error.message}
        </p>
      )}
    </section>
  )
}

export default function App() {
  return (
    <main>
      <h1>Runtime-проверка курсов</h1>
      <FixtureResult name="courses.json" result={validResult} />
      <FixtureResult name="invalid-courses.json" result={invalidResult} />
      <ChecksList checks={checks} />
      <h2>Первая ошибка в граничных случаях</h2>
      <ul>
        {edgeResults.map(({ name, result }) => (
          <li key={name}>
            {name}: {result.ok ? 'принято' : `${result.error.path} — ${result.error.message}`}
          </li>
        ))}
      </ul>
    </main>
  )
}
