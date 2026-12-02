# Задача 1. Props и состояние карточки

## Цель

Описать контракт React-компонента.

## Что нужно сделать

1. Перенесите карточку courses.json в TSX. Определите Course с id, title, category, seats и version.
2. Типизируйте props, выбранный id как string либо null и callback выбора.
3. Покажите один корректный вызов и отдельный пример с ожидаемой ошибкой через @ts-expect-error.

## Требования к результату

- `tsc --noEmit` проходит; ошибочный пример действительно проверяется компилятором.
- Нет `any` и утверждения типа вместо определения контракта.

## Запуск

```bash
cd 02-practical-typescript/task1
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

1. Типы (`src/types.ts`)

   - `CourseCategory` выводится из массива `COURSE_CATEGORIES` и равен `'frontend' | 'fullstack' | 'quality'`.
   - `Course` содержит `id`, `title`, `category`, `seats` и `version`.
   - `SelectedCourseId = Course['id'] | null` описывает выбранный id.
   - `OnSelectCourse = (id: Course['id']) => void` описывает callback выбора.

2. Данные (`src/courses.ts`)

   При импорте JSON TypeScript выводит `category: string`, и такие данные нельзя просто присвоить типу `Course`. Вместо `as Course[]` каждая запись проверяется type guard'ом `isCourse`: категория должна входить в список, `seats` должен быть целым числом от 0, `version` — целым числом от 1. Если запись не проходит проверку, сразу выбрасывается ошибка.

3. Компонент (`src/CourseCard.tsx`)

   Props описаны типом `CourseCardProps = { course; selectedId; onSelect }`. Карточка подсвечивает себя, когда `course.id === selectedId`, и вызывает `onSelect(course.id)` по кнопке. Состояние хранится в `App` как `useState<SelectedCourseId>(null)`. Повторный клик по выбранной карточке снимает выбор.

4. Примеры (`src/CourseCard.examples.tsx`)

   В файле один корректный вызов и три вызова с ожидаемой ошибкой, каждый помечен голой директивой `@ts-expect-error`:
   - в `selectedId` передано число `42`;
   - не передан обязательный `onSelect`;
   - в `category` указано `'design'`, которой нет в `CourseCategory`.

## Самопроверка

- `npm run typecheck` (`tsc --noEmit -p tsconfig.app.json`) проходит без ошибок, `npm run build` и `npm run lint` тоже.
- По `src` нет ни `any`, ни `as`.
- Чтобы проверить, что ошибочные примеры действительно проверяются, я временно удалил строки с `@ts-expect-error`. Компилятор выдал ровно три ошибки:

  ```
  src/CourseCard.examples.tsx(16,60): error TS2322: Type 'number' is not assignable to type 'SelectedCourseId'.
  src/CourseCard.examples.tsx(18,33): error TS2741: Property 'onSelect' is missing in type '{ course: Course; selectedId: string; }' but required in type 'CourseCardProps'.
  src/CourseCard.examples.tsx(22,3): error TS2322: Type '"design"' is not assignable to type '"frontend" | "fullstack" | "quality"'.
  ```

  Если же вызов, помеченный `@ts-expect-error`, станет корректным, `tsc` сообщит `Unused '@ts-expect-error' directive`.
- Собственного кода около 125 непустых строк, это меньше 250, поэтому решение можно отправить прямо в LMS.
