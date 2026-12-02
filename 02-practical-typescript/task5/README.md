# Задача 5. Generic-таблица с ключом строки

## Цель

Сохранить типизацию reusable UI.

## Что нужно сделать

1. Создайте Table<T> с rows, getRowKey и колонками {id, title, render(row)}.
2. Выведите таблицу Course и таблицу {id, status}; не привязывайте компонент к полям конкретной модели.
3. Покажите empty state и стабильные ключи по id.

## Требования к результату

- В render колонки доступен правильный тип строки.
- Перестановка строк не меняет связь строки с её ключом.

## Запуск

```bash
cd 02-practical-typescript/task5
npm install
npm run dev -- --host 127.0.0.1
```

Проверка типов:

```bash
npm run typecheck
```

## Версии

Node 22.22.0, React 19.3.1, TypeScript 7.0.2, Vite 8.3.8.

## Решение

1. Компонент (`src/Table.tsx`)

   ```ts
   type Column<T> = { id: string; title: string; render: (row: T) => ReactNode }
   function Table<T>(props: { rows: readonly T[]; getRowKey: (row: T) => string; columns: readonly Column<T>[]; emptyText?: string })
   ```

   Компонент ничего не знает о полях модели: заголовки берутся из `column.title`, ячейки — из `column.render(row)`, ключ строки — из `getRowKey(row)`. Ключ ячейки — `column.id`. Если `rows` пустой, выводится одна строка с `colSpan` на все колонки и текстом `emptyText`.

2. Две таблицы (`src/columns.tsx`, `src/App.tsx`)

   - `Column<Course>[]`: название, категория, места («нет мест» при 0) и колонка «Заметка» с неуправляемым `<input>`. Она нужна для проверки ключей.
   - `Column<Application>[]` для `{ id, status }`: id и статус по-русски через `Record<Application['status'], string>`.
   - `T` выводится из `rows`, поэтому в `getRowKey` и в каждом `render` параметр сразу имеет нужный тип.

3. Empty state и ключи

   - Кнопка «Очистить» передаёт в таблицу заявок `[]`, и показывается «Заявок нет».
   - Кнопка «Переставить строки» переносит первую строку курсов в конец. Ключ — `course.id`, а не индекс, поэтому React переносит DOM-строку целиком вместе с её состоянием.

4. Проверки типов (`@ts-expect-error` в `src/columns.tsx`)

   - В `render` колонки `Column<Course>` обращение к `course.status` — ошибка, такого поля у `Course` нет.
   - Колонки курсов нельзя передать как `Column<Application>[]`.

## Самопроверка

- `npm run typecheck`, `npm run build` и `npm run lint` проходят без ошибок. В `src` нет `any` и `as`.
- Если убрать `@ts-expect-error`, компилятор выдаёт ошибки:

  ```
  src/columns.tsx(34,30): error TS2339: Property 'status' does not exist on type 'Course'.
  src/columns.tsx(37,14): error TS2322: Type 'Column<Course>[]' is not assignable to type 'Column<Application>[]'.
  ```

- Проверка в браузере: ввёл «моя заметка» в строку `react` и дважды нажал «Переставить строки».

  | Шаг | Порядок строк (key: заметка) |
  |---|---|
  | до | react: моя заметка, typescript, next, testing |
  | после 1 | typescript, next, testing, react: моя заметка |
  | после 2 | next, testing, react: моя заметка, typescript |

  Заметка всегда остаётся в строке `react`. С ключом по индексу она осталась бы в первой строке и «переехала» бы к другому курсу. После «Очистить» таблица заявок показывает «Заявок нет».
- Собственного кода около 174 непустых строк, это меньше 250.
