import Container from './Container'

function Navbar() {
  return (
    <header className="site-nav">
      <Container className="site-nav-inner">
        <a aria-label="CreatorFlow home" className="brand-mark" href="/">
          <span className="live-dot" aria-hidden="true" />
          CreatorFlow
        </a>
        <nav aria-label="Primary navigation" className="site-links">
          <a href="#creators">Creators</a>
          <a href="#showcase">Showcase</a>
          <a href="#experience">Experience</a>
        </nav>
        <a className="nav-cta" href="#showcase">
          Explore
        </a>
      </Container>
    </header>
  )
}

export default Navbar
