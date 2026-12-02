# Задача 4. Generic-функция группировки

## Цель

Обобщить алгоритм без потери типов.

## Что нужно сделать

1. Напишите groupBy<T> с функцией получения строкового ключа и результатом Record<string, T[]>.
2. Проверьте курсы по category и отдельный массив заявок {id, status} по status.
3. Исходные массивы и объекты не изменяйте; пустой массив даёт пустой объект.

## Требования к результату

- Тип элемента группы сохраняется для обоих наборов.
- Не используется приведение через unknown as для маскировки ошибки.

## Запуск

```bash
cd 02-practical-typescript/task4
npm install
npm run dev -- --host 127.0.0.1
```

На странице показаны результаты проверок и обе группировки. Проверка типов:

```bash
npm run typecheck
```

## Версии

Node 22.22.0, React 19.3.1, TypeScript 7.0.2, Vite 8.3.8.

## Решение

1. Функция (`src/groupBy.ts`)

   ```ts
   groupBy<T>(items: readonly T[], getKey: (item: T) => string): Record<string, T[]>
   ```

   - Вход принимается как `readonly T[]`, поэтому функция не может изменить исходный массив, и в неё можно передать замороженный массив.
   - Группы собираются в `Map<string, T[]>`, а в конце превращаются в объект через `Object.fromEntries`. В `push` попадают только новые массивы групп, не исходный. Объекты элементов не копируются и не меняются: в группе лежат те же ссылки.
   - `Map` вместо `{}` выбран намеренно. С обычным объектом ключ `'constructor'` нашёл бы `Object.prototype.constructor`, и группировка сломалась бы.
   - Для пустого массива цикл не выполняется, и результат — `{}`.

2. Данные

   - Курсы — `courses.json` с проверкой type guard'ом из задачи 1, группировка по `category`.
   - Заявки — `src/applications.ts`, тип `{ id: string; status: 'new' | 'approved' | 'rejected' }`, вымышленные данные. Группировка по `status`.

3. Проверки сохранения типа (`src/groupBy.checks.ts`)

   - Через `Expect<Equal<…>>` (`src/typeChecks.ts`) проверено, что результат для курсов имеет тип `Record<string, Course[]>`, а для заявок — `Record<string, Application[]>`. Для замороженных входов тип — `Record<string, Readonly<Course>[]>` и `Record<string, Readonly<Application>[]>`. `T` выводится из входа без потерь.
   - `@ts-expect-error`: группы заявок нельзя присвоить в `Record<string, Course[]>`.
   - `@ts-expect-error`: ключ не может быть числом (`course => course.seats`).
   - Приведений типов (`as`, `unknown as`) в решении нет.

## Самопроверка

- `npm run typecheck`, `npm run build` и `npm run lint` проходят без ошибок.
- Если убрать `@ts-expect-error`, компилятор выдаёт ошибки:

  ```
  src/groupBy.checks.ts(35,14): error TS2322: Type 'Record<string, Application[]>' is not assignable to type 'Record<string, Course[]>'.
  src/groupBy.checks.ts(37,36): error TS2322: Type 'number' is not assignable to type 'string'.
  ```

- Проверки на странице, 8 из 8:
  - `frontend` → `react`, `typescript`; группы `frontend`, `fullstack`, `quality`;
  - `new` → `app-1`, `app-3`;
  - в группах те же объекты, что во входе;
  - замороженные входные массивы и объекты после группировки не изменились, а `Object.freeze` выбросил бы ошибку при попытке записи;
  - без freeze результат такой же;
  - `groupBy([], …)` → `{}`;
  - ключи `constructor` и `toString` работают как обычные.
- Собственного кода около 192 непустых строк, это меньше 250.
