import { useMemo, useState } from 'react'
import { CourseDashboard } from './CourseDashboard.tsx'
import { FIXTURE_NAMES, fixtureLabels, type FixtureName } from './fixtures.ts'
import { loadCourses } from './loadCourses.ts'

export default function App() {
  const [fixture, setFixture] = useState<FixtureName>('valid')
  const state = useMemo(() => loadCourses(fixture), [fixture])

  return (
    <main>
      <h1>Dashboard курсов</h1>
      <fieldset>
        <legend>Источник данных</legend>
        {FIXTURE_NAMES.map((name) => (
          <label key={name}>
            <input
              type="radio"
              name="fixture"
              checked={fixture === name}
              onChange={() => setFixture(name)}
            />{' '}
            {fixtureLabels[name]}{' '}
          </label>
        ))}
      </fieldset>

      {state.status === 'error' && (
        <div className="load-error" role="alert">
          <strong>Не удалось загрузить курсы.</strong> Ошибка в <code>{state.error.path}</code>:{' '}
          {state.error.message}
        </div>
      )}
      {state.status === 'empty' && <p className="empty">Курсов пока нет</p>}
      {state.status === 'ready' && <CourseDashboard key={fixture} initialCourses={state.courses} />}
    </main>
  )
}
