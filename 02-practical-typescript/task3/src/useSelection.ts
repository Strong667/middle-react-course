import { useCallback, useState } from 'react'

export type UseSelectionResult = {
  selectedId: string | null
  select: (id: string) => void
  reset: () => void
}

export function useSelection(initialId: string | null = null): UseSelectionResult {
  const [selectedId, setSelectedId] = useState<string | null>(initialId)

  const select = useCallback((id: string) => {
    setSelectedId(id)
  }, [])

  const reset = useCallback(() => {
    setSelectedId(null)
  }, [])

  return { selectedId, select, reset }
}
