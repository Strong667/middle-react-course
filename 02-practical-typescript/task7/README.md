# Задача 7. DTO в модель интерфейса

## Цель

Отделить внешний контракт от удобной модели.

## Что нужно сделать

1. Задайте DTO {course_id:string, course_title:string, seats_available:number}; преобразуйте валидные значения в {id,title,seats,available}.
2. available вычисляется как seats > 0. Вход преобразователя после проверки имеет тип DTO.
3. Проверьте места 0 и 8 и объясните, почему поля DTO не должны распространяться по всем UI-компонентам.

## Требования к результату

- available=false при seats=0.
- Два преобразования одинакового DTO дают эквивалентную модель без изменения DTO.

## Запуск

```bash
cd 02-practical-typescript/task7
npm install
npm run dev -- --host 127.0.0.1
```

На странице показаны результаты проверок, список курсов и отклонённые записи. Проверка типов:

```bash
npm run typecheck
```

## Версии

Node 22.22.0, React 19.3.1, TypeScript 7.0.2, Vite 8.3.8.

## Данные

`courses.json` и `invalid-courses.json` из условия переписаны в формат DTO с теми же значениями:
- `src/courses-dto.json` — четыре курса, у `typescript` 0 мест, у `next` 8;
- `src/invalid-courses-dto.json` — повреждённые записи: `course_title: null` и `seats_available: "many"`; `course_id: 12` и `seats_available: -1`.

Поля `category` и `version` в DTO по условию нет.

## Решение

1. Типы (`src/courseDto.ts`)

   ```ts
   type CourseDto = { course_id: string; course_title: string; seats_available: number }
   type CourseModel = { id: string; title: string; seats: number; available: boolean }
   ```

2. Проверка и преобразование

   - `isCourseDto(value: unknown): value is CourseDto` — type guard. Он проверяет, что `course_id` и `course_title` — непустые строки, а `seats_available` — целое число от 0.
   - `toCourseModel(dto: Readonly<CourseDto>): CourseModel` принимает только уже проверенный DTO. Сырые данные `unknown` туда не передать, это ошибка компиляции. Функция чистая: каждый раз создаёт новый объект, а `available = seats_available > 0`.
   - `parseCourse(value: unknown)` объединяет оба шага. Он возвращает `{ ok: true, course }` или `{ ok: false, errors }` со списком причин.

3. UI (`src/CourseList.tsx`)

   Компонент принимает только `CourseModel[]` и ничего не знает о `course_id` и `seats_available`. Если обратиться к `model.course_title`, будет ошибка компиляции, она помечена `@ts-expect-error`.

### Почему поля DTO не должны расходиться по UI-компонентам

- **DTO — внешний контракт, им управляет сервер.** Если бэкенд переименует `seats_available` или поменяет формат, при модели нужно поправить только `toCourseModel`. Если DTO расползся по компонентам, придётся искать и менять каждое место.
- **Производные значения считаются в одном месте.** `available` вычисляется один раз. Иначе условие `seats_available > 0` повторялось бы в каждом компоненте, и рано или поздно где-то оно было бы другим, например `>= 0`.
- **Компоненты получают уже проверенные данные.** Проверка стоит на границе, и UI может доверять типу `CourseModel`, не проверяя `null` и строки вместо чисел.
- **Имена удобны интерфейсу:** `title` вместо `course_title`. Компоненты не зависят от соглашений об именах на сервере.

## Самопроверка

- `npm run typecheck`, `npm run build` и `npm run lint` проходят без ошибок. В `src` нет `any` и `as`.
- Если убрать `@ts-expect-error`, компилятор выдаёт ошибки:

  ```
  src/courseDto.checks.ts(30,17): error TS2353: Object literal may only specify known properties, and 'id' does not exist in type 'Readonly<CourseDto>'.
  src/courseDto.checks.ts(32,42): error TS2339: Property 'course_title' does not exist on type 'CourseModel'.
  ```

- Проверки на странице, 7 из 7:
  - все 4 DTO преобразованы;
  - **seats 0 → `available: false`**;
  - **seats 8 → `available: true`**;
  - два вызова `toCourseModel` на одном DTO дают разные объекты с одинаковым содержимым;
  - DTO (заморожен) не изменился;
  - обе повреждённые записи отклонены;
  - в модели только `id`, `title`, `seats`, `available`.
- Отклонённые записи на странице:
  - `#0`: course_title должен быть непустой строкой; seats_available должен быть целым числом от 0;
  - `#1`: course_id должен быть непустой строкой; seats_available должен быть целым числом от 0.
- Собственного кода около 180 непустых строк, это меньше 250.
