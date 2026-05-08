import { motion } from 'framer-motion'

function AnimatedParticles({ particleShift }) {
  return (
    <motion.div
      animate={{ opacity: [0.32, 0.56, 0.32], y: [0, -10, 0] }}
      aria-hidden="true"
      className="animated-particles"
      style={{ x: particleShift }}
      transition={{ duration: 12, ease: 'easeInOut', repeat: Infinity }}
    />
  )
}

export default AnimatedParticles
