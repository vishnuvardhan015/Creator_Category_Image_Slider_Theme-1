const heroFaces = [
  {
    title: 'DESIGN',
    image:
      'linear-gradient(135deg, rgba(6, 182, 212, 0.95), rgba(17, 17, 17, 0.25) 48%, rgba(236, 72, 153, 0.92))',
    className: 'cube-front',
  },
  {
    title: 'MOTION',
    image:
      'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.34), transparent 18%), linear-gradient(145deg, rgba(124, 58, 237, 0.95), rgba(17, 17, 17, 0.38), rgba(6, 182, 212, 0.82))',
    className: 'cube-bottom',
  },
  {
    title: 'FILM',
    image:
      'linear-gradient(90deg, rgba(255,255,255,0.12) 0 5%, transparent 5% 15%), linear-gradient(135deg, rgba(17, 17, 17, 0.96), rgba(236, 72, 153, 0.86), rgba(5, 5, 5, 0.94))',
    className: 'cube-back',
  },
  {
    title: 'AUDIO',
    image:
      'repeating-linear-gradient(90deg, rgba(6,182,212,0.34) 0 8px, transparent 8px 22px), linear-gradient(135deg, rgba(5, 5, 5, 0.98), rgba(124, 58, 237, 0.9), rgba(236, 72, 153, 0.72))',
    className: 'cube-top',
  },
]

function CreatorCarousel() {
  return (
    <main className="cinematic-hero" id="creators">
      <div className="hero-background-word" aria-hidden="true">
        TALENT
      </div>
      <div className="hero-noise" aria-hidden="true" />
      <section className="hero-copy" aria-labelledby="hero-title">
        <p className="cinematic-label">CURATED CREATIVE ATMOSPHERES</p>
        <h1 id="hero-title">A CINEMATIC GARDEN OF CREATIVE TALENT</h1>
        <p>
          Discover creators through a softer lens. A place where visual culture,
          motion, design, and storytelling gather in one immersive landscape,
          shaped for teams who seek work with feeling, precision, and presence.
        </p>
        <div className="hero-actions">
          <a className="hero-cta" href="#showcase">
            Explore Creators
          </a>
          <a className="hero-cta hero-cta-secondary" href="#experience">
            View Showcase
          </a>
        </div>
      </section>
      <section className="rolodex-stage" aria-label="Rotating creative disciplines">
        <div className="cube-wrapper">
          {heroFaces.map((face) => (
            <article className={`cube-face ${face.className}`} key={face.title}>
              <div className="cube-image" style={{ background: face.image }} />
              <h2>{face.title}</h2>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default CreatorCarousel
