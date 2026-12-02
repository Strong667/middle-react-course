import { ChecksList } from './ChecksList.tsx'
import { applicationsByStatus, checks, coursesByCategory } from './groupBy.checks.ts'

export default function App() {
  return (
    <main>
      <h1>groupBy&lt;T&gt;</h1>
      <ChecksList checks={checks} />
      <h2>Курсы по category</h2>
      <pre>{JSON.stringify(coursesByCategory, null, 2)}</pre>
      <h2>Заявки по status</h2>
      <pre>{JSON.stringify(applicationsByStatus, null, 2)}</pre>
    </main>
  )
}
