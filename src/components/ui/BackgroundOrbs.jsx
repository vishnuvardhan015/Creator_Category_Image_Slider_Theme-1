import { motion } from 'framer-motion'

function BackgroundOrbs({ activeColor, meshRotate, meshX }) {
  return (
    <motion.div
      animate={{
        opacity: 1,
        scale: [1, 1.035, 1],
      }}
      aria-hidden="true"
      className="background-glows"
      style={{
        '--orb-active': `${activeColor}40`,
        rotate: meshRotate,
        x: meshX,
      }}
      transition={{
        duration: 9,
        ease: 'easeInOut',
        repeat: Infinity,
      }}
    />
  )
}

export default BackgroundOrbs
