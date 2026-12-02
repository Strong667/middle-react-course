import { useSelection, type UseSelectionResult } from './useSelection.ts'

export function SelectionTypeExample() {
  const { select, reset }: UseSelectionResult = useSelection()

  const selectValid = () => select('react')

  // @ts-expect-error
  const selectNumber = () => select(42)

  return (
    <div>
      <button type="button" onClick={selectValid}>
        react
      </button>
      <button type="button" onClick={selectNumber}>
        42
      </button>
      <button type="button" onClick={reset}>
        reset
      </button>
    </div>
  )
}
