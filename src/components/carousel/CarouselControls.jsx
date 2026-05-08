import { AnimatePresence, motion } from 'framer-motion'
import { SYMBOLS } from '../../utils/constants'

function CarouselControls({
  activeIndex,
  creators,
  onNext,
  onPrevious,
  onSelect,
}) {
  return (
    <nav className="carousel-controls" aria-label="Carousel controls">
      <div className="arrow-row">
        <motion.button
          aria-label="Previous creator category"
          className="nav-button"
          onClick={onPrevious}
          type="button"
          whileHover={{
            borderColor: 'rgba(0, 245, 255, 0.72)',
            boxShadow:
              '0 0 34px rgba(0, 245, 255, 0.26), inset 0 0 0 1px rgba(255, 255, 255, 0.12)',
            color: '#00f5ff',
            scale: 1.08,
            y: -3,
          }}
          whileTap={{ scale: 0.92, y: 1 }}
        >
          {SYMBOLS.arrowLeft}
        </motion.button>
        <motion.button
          aria-label="Next creator category"
          className="nav-button"
          onClick={onNext}
          type="button"
          whileHover={{
            borderColor: 'rgba(0, 245, 255, 0.72)',
            boxShadow:
              '0 0 34px rgba(0, 245, 255, 0.26), inset 0 0 0 1px rgba(255, 255, 255, 0.12)',
            color: '#00f5ff',
            scale: 1.08,
            y: -3,
          }}
          whileTap={{ scale: 0.92, y: 1 }}
        >
          {SYMBOLS.arrowRight}
        </motion.button>
      </div>

      <div className="dots" role="tablist" aria-label="Creator category slides">
        <AnimatePresence initial={false}>
          {creators.map((creator, index) => (
            <motion.button
              animate={{
                opacity: index === activeIndex ? 1 : 0.54,
                scale: index === activeIndex ? 1 : 0.86,
                width: index === activeIndex ? 34 : 10,
              }}
              aria-label={`Show ${creator.title}`}
              aria-selected={index === activeIndex}
              className={`dot${index === activeIndex ? ' is-active' : ''}`}
              key={creator.id}
              onClick={() => onSelect(index)}
              role="tab"
              style={{ '--dot-color': creator.glowColor }}
              type="button"
              whileHover={{ opacity: 1, scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </AnimatePresence>
      </div>
    </nav>
  )
}

export default CarouselControls
