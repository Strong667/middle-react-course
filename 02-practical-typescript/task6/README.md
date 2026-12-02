# Задача 6. Utility types и разрешённое изменение

## Цель

Ограничить данные операции обновления.

## Что нужно сделать

1. Из Course получите CoursePreview через Pick и CourseEdit через Partial<Pick<Course, title и seats>>.
2. Опишите функцию applyEdit, возвращающую новую запись. Изменение id и version через edit запретите типом.
3. Добавьте compile-time проверки разрешённых и запрещённых полей.

## Требования к результату

- Исходный объект не изменяется.
- Readonly-представление не используется как повод мутировать вход.

## Запуск

```bash
cd 02-practical-typescript/task6
npm install
npm run dev -- --host 127.0.0.1
```

На странице показаны результаты проверок и примеры записей. Проверка типов:

```bash
npm run typecheck
```

## Версии

Node 22.22.0, React 19.3.1, TypeScript 7.0.2, Vite 8.3.8.

## Решение

1. Типы (`src/courseEdit.ts`)

   ```ts
   type CoursePreview = Pick<Course, 'id' | 'title' | 'category'>
   type CourseEdit = Partial<Pick<Course, 'title' | 'seats'>>
   type ForbiddenEditFields = { [Key in Exclude<keyof Course, keyof CourseEdit>]?: never }
   type AllowedCourseEdit = CourseEdit & ForbiddenEditFields
   ```

   Одного `CourseEdit` мало. Проверка лишних свойств срабатывает только для объектного литерала, а переменная `{ title, id }` структурно подошла бы к `CourseEdit`. `ForbiddenEditFields` явно задаёт `id`, `category` и `version` как `never`, поэтому запрещённое поле ловится в любом случае.

2. Функция

   ```ts
   applyEdit(course: Readonly<Course>, edit: AllowedCourseEdit): Course
   ```

   - Возвращает новый объект `{ ...course, title: edit.title ?? course.title, seats: edit.seats ?? course.seats }`.
   - Используется `??`, а не `||`, поэтому `seats: 0` сохраняется. Явный `{ title: undefined }` не затирает поле.
   - `id` и `version` всегда берутся из исходной записи.
   - `Readonly<Course>` на входе — это обещание не мутировать, а не причина обходить его. В функции нет записи в `course` и нет приведения, которое снимало бы `readonly`.

3. Compile-time проверки (`src/courseEdit.checks.ts`)

   - Разрешено: `keyof CourseEdit` — ровно `'title' | 'seats'`, оба поля необязательные, `keyof CoursePreview` — `'id' | 'title' | 'category'`. Это проверено через `Expect<Equal<…>>`.
   - Запрещено, каждый случай помечен `@ts-expect-error`:
     - `{ id: 'other' }`;
     - `{ version: 2 }`;
     - переменная `{ title, id }`, не литерал;
     - `{ seats: '5' }`;
     - `preview.seats`;
     - присваивание `course.title` у `Readonly<Course>`.

## Самопроверка

- `npm run typecheck`, `npm run build` и `npm run lint` проходят без ошибок. В `src` нет `any` и `as`.
- Если убрать `@ts-expect-error`, компилятор выдаёт 6 ошибок:

  ```
  src/courseEdit.checks.ts(23,23): error TS2322: Type 'string' is not assignable to type 'undefined'.
  src/courseEdit.checks.ts(25,23): error TS2322: Type 'number' is not assignable to type 'undefined'.
  src/courseEdit.checks.ts(28,21): error TS2345: Argument of type '{ title: string; id: string; }' is not assignable to parameter of type 'AllowedCourseEdit'.
  src/courseEdit.checks.ts(30,23): error TS2322: Type 'string' is not assignable to type 'number'.
  src/courseEdit.checks.ts(32,37): error TS2339: Property 'seats' does not exist on type 'CoursePreview'.
  src/courseEdit.checks.ts(35,10): error TS2540: Cannot assign to 'title' because it is a read-only property.
  ```

- Проверки на странице, 8 из 8:
  - результат — новый объект;
  - исходная запись (заморожена через `Object.freeze`) не изменилась;
  - правка `title` не трогает остальные поля;
  - `seats: 0` сохраняется;
  - можно менять оба поля сразу;
  - `id` и `version` не меняются;
  - пустая правка даёт равную копию;
  - в превью только `id`, `title`, `category`.
- Собственного кода около 187 непустых строк, это меньше 250.
