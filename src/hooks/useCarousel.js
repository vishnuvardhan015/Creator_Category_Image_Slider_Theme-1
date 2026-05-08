import { useCallback, useEffect, useState } from 'react'
import { INITIAL_CREATOR_INDEX } from '../utils/constants'
import { getWrappedIndex } from '../utils/carouselHelpers'

export function useCarousel(total, initialIndex = INITIAL_CREATOR_INDEX) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)

  const goToPrevious = useCallback(() => {
    setActiveIndex((current) => getWrappedIndex(current - 1, total))
  }, [total])

  const goToNext = useCallback(() => {
    setActiveIndex((current) => getWrappedIndex(current + 1, total))
  }, [total])

  const goToIndex = useCallback(
    (index) => {
      setActiveIndex(getWrappedIndex(index, total))
    },
    [total],
  )

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') goToPrevious()
      if (event.key === 'ArrowRight') goToNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [goToNext, goToPrevious])

  return {
    activeIndex,
    goToIndex,
    goToNext,
    goToPrevious,
  }
}
