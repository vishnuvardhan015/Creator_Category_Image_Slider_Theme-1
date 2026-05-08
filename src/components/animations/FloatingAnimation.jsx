function FloatingAnimation({ children, className = '', ...props }) {
  return (
    <div className={`floating-animation ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export default FloatingAnimation
