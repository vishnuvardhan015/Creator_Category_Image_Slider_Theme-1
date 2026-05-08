function SlideReveal({ children, className = '', ...props }) {
  return (
    <div className={`slide-reveal ${className}`.trim()} {...props}>
      {children}
    </div>
  )
}

export default SlideReveal
