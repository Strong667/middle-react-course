import type { ReactNode } from 'react'

export type Column<T> = {
  id: string
  title: string
  render: (row: T) => ReactNode
}

type TableProps<T> = {
  rows: readonly T[]
  getRowKey: (row: T) => string
  columns: readonly Column<T>[]
  emptyText?: string
}

export function Table<T>({ rows, getRowKey, columns, emptyText = 'Нет данных' }: TableProps<T>) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.id}>{column.title}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={columns.length} className="empty">
              {emptyText}
            </td>
          </tr>
        ) : (
          rows.map((row) => (
            <tr key={getRowKey(row)} data-key={getRowKey(row)}>
              {columns.map((column) => (
                <td key={column.id}>{column.render(row)}</td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}
