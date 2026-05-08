import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { getCarouselPosition } from '../../utils/carouselHelpers'
import CarouselCard from './CarouselCard'

const cinematicSpring = {
  type: 'spring',
  stiffness: 110,
  damping: 20,
  mass: 0.9,
}

function CarouselTrack({
  activeIndex,
  creators,
  onNext,
  onPrevious,
  swipeHandlers,
}) {
  const dragX = useMotionValue(0)
  const springX = useSpring(dragX, cinematicSpring)
  const rotateY = useTransform(springX, [-220, 220], [-5.5, 5.5])
  const rotateX = useTransform(springX, [-220, 220], [0.9, -0.9])
  const z = useTransform(springX, [-220, 0, 220], [-28, 0, -28])

  const handleDrag = (_, info) => {
    dragX.set(info.offset.x * 0.22)
  }

  const handleDragEnd = (_, info) => {
    const hasMomentum = Math.abs(info.velocity.x) > 420
    const hasOffset = Math.abs(info.offset.x) > 72
    dragX.set(0)

    if (hasMomentum || hasOffset) {
      if (info.offset.x < 0 || info.velocity.x < -420) onNext()
      if (info.offset.x > 0 || info.velocity.x > 420) onPrevious()
    }
  }

  return (
    <motion.section
      className="carousel-shell"
      aria-label="Creator categories"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.14}
      dragMomentum
      dragTransition={{
        bounceDamping: 20,
        bounceStiffness: 110,
        power: 0.18,
        timeConstant: 260,
      }}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      style={{ rotateX, rotateY, x: springX, z }}
      transition={cinematicSpring}
      whileTap={{ cursor: 'grabbing' }}
      {...swipeHandlers}
    >
      {creators.map((creator, index) => {
        const position = getCarouselPosition(index, activeIndex, creators.length)

        return (
          <CarouselCard
            creator={creator}
            index={index}
            isActive={index === activeIndex}
            key={creator.id}
            position={position}
          />
        )
      })}
    </motion.section>
  )
}

export default CarouselTrack
