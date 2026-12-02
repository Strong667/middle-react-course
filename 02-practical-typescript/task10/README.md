# Задача 10. Контракты типизированного dashboard

## Цель

Применить типы на границах небольшого приложения.

## Что нужно сделать

1. Объедините чтение локального JSON как unknown, проверку, таблицу и форму редактирования курса.
2. Покажите ошибку загрузки данных, пустой набор и валидный список через переключение локальных fixtures.
3. Приложите схему DTO/validation/model/UI и результат tsc --noEmit. Не используйте Next.js и сетевой API.

## Требования к результату

- Повреждённый fixture даёт контролируемое сообщение.
- Типизация не допускает прямого попадания непроверенного unknown в компонент.

## Ссылки

- GitHub Pages: https://strong667.github.io/middle-react-course/02-practical-typescript/task10/
- Код: https://github.com/Strong667/middle-react-course/tree/main/02-practical-typescript/task10

## Запуск

```bash
cd 02-practical-typescript/task10
npm install
npm run dev -- --host 127.0.0.1
```

Проверка типов:

```bash
npm run typecheck
```

Сборка для GitHub Pages: base задаётся переменной `VITE_BASE`. Её выставляет workflow `.github/workflows/pages.yml` в корне репозитория.

```bash
VITE_BASE=/middle-react-course/02-practical-typescript/task10/ npm run build
```

Маршрутов в приложении нет, поэтому роутер не нужен, и прямое обновление страницы работает.

## Версии

Node 22.22.0, React 19.3.1, TypeScript 7.0.2, Vite 8.3.8. Next.js и сетевого API нет.

## Схема DTO / validation / model / UI

```mermaid
flowchart LR
  subgraph DTO["DTO: внешние данные"]
    F1["fixtures/courses.json"]
    F2["fixtures/empty-courses.json"]
    F3["fixtures/invalid-courses.json"]
  end
  R["readFixture(name): unknown"]
  V["validateCourses(input: unknown)<br/>ValidationResult&lt;Course[]&gt;"]
  L["loadCourses(name): LoadState<br/>error | empty | ready"]
  subgraph UI["UI: только Course"]
    E["Сообщение об ошибке<br/>path + message"]
    M["Курсов пока нет"]
    D["CourseDashboard<br/>initialCourses: Course[]"]
    T["Table&lt;Course&gt;"]
    FORM["CourseEditForm<br/>CourseDraft → CourseUpdate"]
  end
  F1 & F2 & F3 --> R --> V --> L
  L -- error --> E
  L -- empty --> M
  L -- ready --> D
  D --> T
  D --> FORM
  FORM -- "onSubmit(id, CourseUpdate)" --> D
```

| Слой | Тип | Файл |
|---|---|---|
| DTO | `unknown`: JSON в формате `courses.json`, ничего не гарантировано | `src/fixtures/*.json`, `src/fixtures.ts` |
| Validation | `unknown → ValidationResult<Course[]>`, первая ошибка с путём | `src/validateCourses.ts` |
| Model | `Course`, `LoadState`, `CourseDraft`, `CourseUpdate` | `src/types.ts`, `src/loadCourses.ts` |
| UI | компоненты принимают только `Course` и `CourseUpdate` | `src/App.tsx`, `src/CourseDashboard.tsx`, `src/Table.tsx`, `src/CourseEditForm.tsx` |

## Решение

Приложение собрано из предыдущих задач:
- проверка `unknown` — из задачи 8;
- `Table<T>` — из задачи 5;
- форма с draft и отменой — из задачи 9.

1. Чтение. `fixtures` объявлен как `Record<FixtureName, unknown>`, поэтому тип, который TypeScript вывел для JSON, сразу теряется. `readFixture` возвращает `unknown` (копию через `structuredClone`) — так выглядит «ответ сервера», которому нельзя доверять.
2. Проверка и состояние. `loadCourses` превращает результат проверки в размеченное объединение `LoadState`:
   - `{ status: 'error', error }`;
   - `{ status: 'empty' }`;
   - `{ status: 'ready', courses: Course[] }`.
3. UI.
   - `App` переключает fixture радиокнопками и рендерит одно из трёх состояний. При ошибке показывается контролируемое сообщение с `role="alert"`, путём и описанием.
   - `CourseDashboard` получает только `Course[]` и монтируется с `key={fixture}`, поэтому при смене источника локальные правки сбрасываются.
   - В таблице кнопка «Редактировать» открывает форму. Форма отдаёт наверх только `CourseUpdate` с `seats: number`.
4. Граница типов (`src/boundary.checks.tsx`). Передать `unknown` из `readFixture` в компонент без проверки нельзя. Все три попытки помечены `@ts-expect-error`:
   - `initialCourses` в `CourseDashboard`;
   - `rows` в `Table`;
   - присваивание в `Course`.

## Самопроверка

- Результат `tsc --noEmit`, вывод пустой, код выхода 0:

  ```
  $ npx tsc --noEmit -p tsconfig.app.json
  $ echo $?
  0
  ```

  `npm run build` и `npm run lint` тоже проходят. В `src` нет `any` и `as`.
- Если убрать `@ts-expect-error`, компилятор выдаёт:

  ```
  src/boundary.checks.tsx(9,52): error TS2322: Type 'unknown' is not assignable to type 'Course[]'.
  src/boundary.checks.tsx(11,38): error TS2322: Type 'unknown' is not assignable to type 'readonly Course[]'.
  src/boundary.checks.tsx(13,14): error TS2322: Type 'unknown' is not assignable to type 'Course'.
  ```

- Проверка в браузере:

  | Fixture | Результат |
  |---|---|
  | courses.json | таблица из 4 курсов |
  | empty-courses.json | «Курсов пока нет», таблицы нет |
  | invalid-courses.json | «Не удалось загрузить курсы. Ошибка в `$[0].title`: title должен быть непустой строкой, получено null», таблицы нет |
  | снова courses.json | таблица из 4 курсов |

  Редактирование `typescript`: `seats = -1` даёт ошибку «Количество мест не может быть меньше 0», draft остаётся, строка таблицы не меняется. `seats = 4` сохраняется, и в таблице становится 4.
- Собственного кода около 363 непустых строк, это больше 250, поэтому по условию нужны commit и GitHub Pages. Ссылки указаны выше.
