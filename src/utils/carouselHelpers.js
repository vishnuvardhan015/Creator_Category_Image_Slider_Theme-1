export function getCarouselPosition(index, activeIndex, total) {
  let position = index - activeIndex
  const midpoint = total / 2

  if (position > midpoint) position -= total
  if (position < -midpoint) position += total

  return Math.abs(position) <= 2 ? position : 3
}

export function getWrappedIndex(index, total) {
  return (index + total) % total
}
