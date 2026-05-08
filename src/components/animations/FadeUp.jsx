function FadeUp({ children, className = '', ...props }) {
  return (
    <div className={`fade-up ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export default FadeUp
