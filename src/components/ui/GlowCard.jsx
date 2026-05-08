import { motion } from 'framer-motion'

function GlowCard({ children, className = '', ...props }) {
  return (
    <motion.article className={`glow-card ${className}`.trim()} {...props}>
      {children}
    </motion.article>
  )
}

export default GlowCard
