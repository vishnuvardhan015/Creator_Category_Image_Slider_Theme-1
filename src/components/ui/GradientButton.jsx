import { motion } from 'framer-motion'

function GradientButton({ children, className = '', ...props }) {
  return (
    <motion.button
      className={`gradient-button ${className}`.trim()}
      type="button"
      whileHover={{
        boxShadow:
          '0 22px 56px color-mix(in srgb, var(--card-color) 42%, transparent), 0 0 34px rgba(255, 255, 255, 0.18)',
        scale: 1.045,
        y: -2,
      }}
      whileTap={{ scale: 0.96, y: 1 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default GradientButton
