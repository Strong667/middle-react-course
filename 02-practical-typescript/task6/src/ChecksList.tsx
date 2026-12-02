export type Check = {
  name: string
  ok: boolean
}

export function ChecksList({ checks }: { checks: Check[] }) {
  const passed = checks.filter((check) => check.ok).length

  return (
    <section>
      <h2>
        Проверки: {passed} из {checks.length}
      </h2>
      <ul className="checks">
        {checks.map((check) => (
          <li key={check.name} className={check.ok ? 'ok' : 'fail'}>
            {check.ok ? '✓' : '✗'} {check.name}
          </li>
        ))}
      </ul>
    </section>
  )
}
