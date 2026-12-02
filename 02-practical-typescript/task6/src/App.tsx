import { ChecksList } from './ChecksList.tsx'
import { checks, original, preview, seatsZero, titleEdited } from './courseEdit.checks.ts'

export default function App() {
  return (
    <main>
      <h1>Utility types и applyEdit</h1>
      <ChecksList checks={checks} />
      <h2>Исходная запись</h2>
      <pre>{JSON.stringify(original, null, 2)}</pre>
      <h2>applyEdit(original, {'{ title }'})</h2>
      <pre>{JSON.stringify(titleEdited, null, 2)}</pre>
      <h2>applyEdit(original, {'{ seats: 0 }'})</h2>
      <pre>{JSON.stringify(seatsZero, null, 2)}</pre>
      <h2>CoursePreview</h2>
      <pre>{JSON.stringify(preview, null, 2)}</pre>
    </main>
  )
}
