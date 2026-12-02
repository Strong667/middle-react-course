# Задача 9. Типизированная форма редактирования

## Цель

Согласовать типы формы и модели.

## Что нужно сделать

1. Создайте React-форму title и seats с локальным draft, ошибками по полям и submit.
2. Разделите строковый ввод seats и числовую модель Course; правило title — 1–80 символов после trim.
3. При отмене верните значения исходной записи; сетевую отправку не добавляйте.

## Требования к результату

- Неуспешный submit сохраняет введённый draft.
- Успешный submit передаёт данные с корректными типами.

## Запуск

```bash
cd 02-practical-typescript/task9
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

Задача развивает задачу 2: карточки курсов и выбор курса остались прежними.

1. Типы (`src/types.ts`)

   ```ts
   type CourseDraft = { title: string; seats: string }
   type CourseUpdate = Pick<Course, 'title' | 'seats'>
   type CourseDraftErrors = Partial<Record<keyof CourseDraft, string>>
   type DraftValidationResult = { ok: true; value: CourseUpdate } | { ok: false; errors: CourseDraftErrors }
   ```

   Ввод хранится строками (`CourseDraft`), модель — с числом (`CourseUpdate`, `seats: number`). Перейти от одного к другому можно только через `validateDraft`. Draft нельзя передать туда, где ждут модель: в `src/types.checks.ts` это проверено через `@ts-expect-error`.

2. Проверка (`src/validation.ts`)

   - `title`: после `trim` от 1 до 80 символов. Сообщения: «Укажите название» или «Название не длиннее 80 символов (сейчас N)».
   - `seats`: пустое значение, не число, дробь и отрицательное отклоняются, как в задаче 2. `Number()` вызывается только после проверки.
   - При успехе возвращается `{ title: trimmed, seats: Number(...) }`.

3. Форма (`src/CourseEditForm.tsx`)

   - Локальный `draft` и `errors` по полям. Один обработчик `handleChange(field: keyof CourseDraft)` возвращает `(event: ChangeEvent<HTMLInputElement>) => void`.
   - **Неуспешный submit** показывает ошибки и не трогает `draft`, поэтому введённое остаётся в полях.
   - **Успешный submit** вызывает `onSubmit(id, update: CourseUpdate)`, а draft нормализуется (`trim`).
   - **Отмена** делает `setDraft(toDraft(course))` и очищает ошибки. В полях снова значения исходной записи.
   - Сетевой отправки нет: `App` просто обновляет локальный массив курсов и показывает последний payload вместе с `typeof seats`.

## Самопроверка

- `npm run typecheck`, `npm run build` и `npm run lint` проходят без ошибок. В `src` нет `any` и `as`.
- Если убрать `@ts-expect-error`, компилятор выдаёт:

  ```
  src/types.checks.ts(5,14): error TS2322: Type 'CourseDraft' is not assignable to type 'CourseUpdate'.
  ```

- Проверка в браузере на курсе `react`:

  | Действие | Поля после действия | Ошибки | Запись |
  |---|---|---|---|
  | title `'   '`, seats `abc`, «Сохранить» | `'   '` / `abc` (draft сохранён) | Укажите название; Введите число | не изменилась |
  | title из 81 символа, «Сохранить» | 81 символ | Название не длиннее 80 символов (сейчас 81) | не изменилась |
  | «Отменить» | `React-интерфейсы` / `12` | нет | не изменилась |
  | title `'  Новые интерфейсы  '`, seats `7`, «Сохранить» | `Новые интерфейсы` / `7` | нет | обновлена |

  Payload последнего submit: `{"id":"react","update":{"title":"Новые интерфейсы","seats":7}}`, `typeof seats = number`.
- Собственного кода около 231 непустой строки, это меньше 250.
