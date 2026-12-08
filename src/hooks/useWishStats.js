import { useMemo } from 'react'
import { useWishStore } from '../store/useWishStore'
import { getWishStats } from '../utils/stats'
import { useToday } from './useToday'

export function useWishStats() {
  const wishes = useWishStore((state) => state.wishes)
  const today = useToday()

  return useMemo(() => getWishStats(wishes, today), [wishes, today])
}
