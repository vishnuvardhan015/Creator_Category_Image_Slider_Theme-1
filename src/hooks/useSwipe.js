import { useRef } from 'react'
import { SWIPE_THRESHOLD } from '../utils/constants'

export function useSwipe({ onSwipeLeft, onSwipeRight, threshold = SWIPE_THRESHOLD }) {
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const onTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
    touchEndX.current = event.touches[0].clientX
  }

  const onTouchMove = (event) => {
    touchEndX.current = event.touches[0].clientX
  }

  const onTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current

    if (distance > threshold) onSwipeLeft()
    if (distance < -threshold) onSwipeRight()
  }

  return {
    onTouchEnd,
    onTouchMove,
    onTouchStart,
  }
}
