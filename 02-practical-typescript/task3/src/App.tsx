import { CourseCardsView } from './CourseCardsView.tsx'
import { CourseTableView } from './CourseTableView.tsx'
import { courses } from './courses.ts'

export default function App() {
  return (
    <main>
      <h1>Каталог курсов</h1>
      <CourseCardsView courses={courses} />
      <CourseTableView courses={courses} />
    </main>
  )
}
