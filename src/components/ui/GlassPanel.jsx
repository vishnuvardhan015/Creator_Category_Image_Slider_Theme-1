function GlassPanel({ children, className = '', ...props }) {
  return (
    <div className={`glass-panel ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export default GlassPanel
