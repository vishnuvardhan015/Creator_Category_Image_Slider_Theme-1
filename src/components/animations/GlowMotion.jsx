function GlowMotion({ children, className = '', ...props }) {
  return (
    <div className={`glow-motion ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export default GlowMotion
