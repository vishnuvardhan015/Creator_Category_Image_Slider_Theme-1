import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { memo } from 'react'
import { staggerDelay } from '../../utils/animationVariants'
import { SYMBOLS } from '../../utils/constants'
import GradientButton from '../ui/GradientButton'
import GlowCard from '../ui/GlowCard'

const springTransition = {
  type: 'spring',
  stiffness: 110,
  damping: 20,
  mass: 0.9,
}

const positionVariants = {
  '-2': {
    filter: 'blur(6px) saturate(0.58) brightness(0.74)',
    opacity: 0.22,
    rotateX: 2,
    rotateY: 54,
    scale: 0.64,
    x: '-420px',
    y: 24,
    z: -360,
  },
  '-1': {
    filter: 'blur(2px) saturate(0.78) brightness(0.86)',
    opacity: 0.45,
    rotateX: 1,
    rotateY: 35,
    scale: 0.82,
    x: '-220px',
    y: 10,
    z: -120,
  },
  0: {
    filter: 'blur(0px) saturate(1.06) brightness(1.08)',
    opacity: 1,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    x: '0px',
    y: -2,
    z: 120,
  },
  1: {
    filter: 'blur(2px) saturate(0.78) brightness(0.86)',
    opacity: 0.45,
    rotateX: 1,
    rotateY: -35,
    scale: 0.82,
    x: '220px',
    y: 10,
    z: -120,
  },
  2: {
    filter: 'blur(6px) saturate(0.58) brightness(0.74)',
    opacity: 0.22,
    rotateX: 2,
    rotateY: -54,
    scale: 0.64,
    x: '420px',
    y: 24,
    z: -360,
  },
  3: {
    filter: 'blur(12px) saturate(0.45) brightness(0.64)',
    opacity: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 0.5,
    x: '0px',
    y: 34,
    z: -560,
  },
}

function CarouselCard({ creator, index, isActive, position }) {
  const pointerX = useMotionValue(160)
  const pointerY = useMotionValue(210)
  const smoothPointerX = useSpring(pointerX, springTransition)
  const smoothPointerY = useSpring(pointerY, springTransition)
  const rotateX = useTransform(smoothPointerY, [0, 420], [5, -5])
  const rotateZ = useTransform(smoothPointerX, [0, 320], [-1.4, 1.4])
  const glowX = useTransform(smoothPointerX, [0, 320], ['18%', '82%'])
  const glowY = useTransform(smoothPointerY, [0, 420], ['14%', '86%'])
  const basePosition = positionVariants[position] ?? positionVariants[3]
  const animatePosition = {
    ...basePosition,
    y: isActive ? [-2, -12, -2] : basePosition.y,
  }
  const zIndex = Math.max(1, 20 - Math.abs(position) * 5)

  const handlePointerMove = (event) => {
    if (!isActive) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(event.clientX - rect.left)
    pointerY.set(event.clientY - rect.top)
  }

  const handlePointerLeave = () => {
    pointerX.set(160)
    pointerY.set(210)
  }

  return (
    <GlowCard
      animate={animatePosition}
      aria-hidden={Math.abs(position) > 2}
      aria-label={creator.title}
      className="creator-card"
      data-position={position}
      initial={{
        filter: 'blur(10px) saturate(0.5)',
        opacity: 0,
        rotateY: index % 2 === 0 ? -42 : 42,
        scale: 0.72,
        y: 36,
        z: -520,
      }}
      layout
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      style={{
        '--accent-gradient': creator.accentGradient,
        '--card-bg': creator.accentGradient,
        '--card-color': creator.glowColor,
        '--creator-image': creator.image,
        '--delay': staggerDelay(index),
        '--glow-x': glowX,
        '--glow-y': glowY,
        rotateX: isActive ? rotateX : undefined,
        rotateZ: isActive ? rotateZ : 0,
        zIndex,
      }}
      transition={{
        ...springTransition,
        opacity: {
          duration: 0.58,
          ease: [0.32, 0.72, 0, 1],
        },
        filter: {
          duration: 0.7,
          ease: [0.32, 0.72, 0, 1],
        },
        y: isActive
          ? {
              duration: 3.4,
              ease: 'easeInOut',
              repeat: Infinity,
            }
          : springTransition,
      }}
      whileHover={
        Math.abs(position) <= 1
          ? {
              boxShadow:
                position === 0
                  ? `0 42px 124px rgba(0, 0, 0, 0.62), 0 0 72px ${creator.glowColor}66`
                  : `0 32px 86px rgba(0, 0, 0, 0.5), 0 0 42px ${creator.glowColor}3f`,
              rotateX: position === 0 ? -2.5 : 1,
              scale: position === 0 ? 1.04 : 0.86,
              y: position === 0 ? -12 : -6,
            }
          : undefined
      }
    >
      <motion.div
        animate={{
          backgroundPosition: isActive
            ? ['0% 50%', '100% 50%', '0% 50%']
            : '50% 50%',
        }}
        aria-hidden="true"
        className="animated-border"
        transition={{ duration: 5.5, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.div
        animate={{
          opacity: isActive ? 0.9 : 0.58,
          scale: isActive ? 1.04 : 1,
        }}
        aria-hidden="true"
        className="creator-image-layer"
        transition={springTransition}
        whileHover={{ scale: isActive ? 1.1 : 1.04 }}
      />
      <motion.div
        animate={{
          opacity: isActive ? 1 : 0.72,
          x: isActive ? [-8, 8, -8] : 0,
        }}
        aria-hidden="true"
        className="creator-particles"
        transition={{ duration: 6, ease: 'easeInOut', repeat: Infinity }}
      />
      <motion.svg
        animate={{
          rotate: isActive ? [-16, -8, -16] : -16,
          scale: isActive ? [1, 1.06, 1] : 1,
        }}
        aria-hidden="true"
        className="creator-blob"
        transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
        viewBox="0 0 200 200"
      >
        <path
          d="M45.2,-60.7C58.8,-52.7,70.4,-39.3,75.1,-23.7C79.9,-8.1,77.8,9.8,70.7,24.4C63.7,38.9,51.7,50.1,38.1,60.5C24.5,71,9.3,80.8,-6.5,79.9C-22.3,79,-38.8,67.5,-51.1,53.7C-63.3,39.9,-71.4,23.9,-74.1,6.6C-76.8,-10.8,-74.2,-29.4,-64.4,-41.9C-54.6,-54.5,-37.6,-61,-21.3,-67.2C-5,-73.4,10.6,-79.2,25.4,-75.6C40.1,-72.1,54.1,-59.4,45.2,-60.7Z"
          fill="currentColor"
          transform="translate(100 100)"
        />
      </motion.svg>
      <div className="creator-glow-ring" />

      <motion.div
        animate={{
          scale: isActive ? [1, 1.035, 1] : 1,
          y: isActive ? [0, -5, 0] : 0,
        }}
        className="creator-photo"
        transition={{ duration: 4, ease: 'easeInOut', repeat: Infinity }}
      >
        <span aria-hidden="true">{creator.icon}</span>
      </motion.div>

      <div className="card-content">
        <span className="theme-mood">{creator.themeMood}</span>
        <h2>{creator.title}</h2>
        <p>{creator.description}</p>
      </div>

      <div className="rating-row" aria-label={`${creator.rating} stars`}>
        <span className="stars" aria-hidden="true">
          {SYMBOLS.star.repeat(5)}
        </span>
        <span>
          {creator.rating} {SYMBOLS.separator}{' '}
          {creator.creatorsCount.toLocaleString()} creators
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {isActive ? (
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            key="button"
          >
            <GradientButton>Hire Now</GradientButton>
          </motion.div>
        ) : (
          <motion.div
            animate={{ opacity: 1 }}
            className="hire-placeholder"
            key="placeholder"
          />
        )}
      </AnimatePresence>
    </GlowCard>
  )
}

export default memo(CarouselCard)
