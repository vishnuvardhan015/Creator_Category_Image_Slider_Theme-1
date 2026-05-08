import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

const creatorsData = [
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    description: 'Identity systems, campaign visuals, and refined editorial direction.',
    image:
      'radial-gradient(circle at 24% 18%, rgba(255, 248, 239, 0.18), transparent 18%), linear-gradient(135deg, rgba(18, 24, 62, 0.45), rgba(199, 182, 255, 0.3)), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.9',
    creatorsCount: '2.4M creators',
    accentGradient: 'linear-gradient(135deg, #fff2d4, #c7b6ff 54%, #f2a9c8)',
    glowColor: 'rgba(199, 182, 255, 0.36)',
    imagePosition: '36% center',
    tint: 'rgba(199, 182, 255, 0.34)',
  },
  {
    id: 'content-creator',
    title: 'Content Creator',
    description: 'Cinematic short-form stories shaped for culture, rhythm, and reach.',
    image:
      'radial-gradient(circle at 72% 14%, rgba(242, 169, 200, 0.25), transparent 22%), linear-gradient(145deg, rgba(32, 13, 45, 0.35), rgba(242, 169, 200, 0.24)), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.8',
    creatorsCount: '3.1M creators',
    accentGradient: 'linear-gradient(135deg, #fff2d4, #f2a9c8 52%, #ffd2a1)',
    glowColor: 'rgba(242, 169, 200, 0.34)',
    imagePosition: '50% center',
    tint: 'rgba(242, 169, 200, 0.3)',
  },
  {
    id: 'video-editor',
    title: 'Video Editor',
    description: 'Narrative pacing, polished cuts, and atmospheric launch films.',
    image:
      'linear-gradient(90deg, rgba(255, 248, 239, 0.1) 0 5%, transparent 5% 14%), linear-gradient(135deg, rgba(8, 14, 36, 0.34), rgba(169, 216, 238, 0.22)), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.9',
    creatorsCount: '1.8M creators',
    accentGradient: 'linear-gradient(135deg, #a9d8ee, #fff2d4 52%, #c7b6ff)',
    glowColor: 'rgba(169, 216, 238, 0.34)',
    imagePosition: '58% center',
    tint: 'rgba(169, 216, 238, 0.28)',
  },
  {
    id: 'motion-designer',
    title: 'Motion Designer',
    description: 'Elegant kinetic systems, title sequences, and premium motion language.',
    image:
      'conic-gradient(from 140deg at 62% 30%, rgba(255, 210, 161, 0.18), rgba(199, 182, 255, 0.16), transparent, rgba(255, 210, 161, 0.18)), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.7',
    creatorsCount: '920K creators',
    accentGradient: 'linear-gradient(135deg, #ffd2a1, #fff2d4 48%, #f2a9c8)',
    glowColor: 'rgba(255, 210, 161, 0.34)',
    imagePosition: '64% center',
    tint: 'rgba(255, 210, 161, 0.28)',
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    description: 'Calm product interfaces with clear systems and emotional polish.',
    image:
      'linear-gradient(135deg, rgba(255, 248, 239, 0.12), transparent 34%), radial-gradient(circle at 28% 20%, rgba(199, 182, 255, 0.28), transparent 22%), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.9',
    creatorsCount: '1.5M creators',
    accentGradient: 'linear-gradient(135deg, #c7b6ff, #a9d8ee 50%, #fff2d4)',
    glowColor: 'rgba(199, 182, 255, 0.33)',
    imagePosition: '44% center',
    tint: 'rgba(199, 182, 255, 0.28)',
  },
  {
    id: 'photographer',
    title: 'Photographer',
    description: 'Light-led imagery for travel, lifestyle, spaces, and brand worlds.',
    image:
      'radial-gradient(circle at 64% 18%, rgba(255, 242, 212, 0.26), transparent 20%), linear-gradient(145deg, rgba(255, 210, 161, 0.16), rgba(6, 8, 20, 0.18)), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.8',
    creatorsCount: '1.2M creators',
    accentGradient: 'linear-gradient(135deg, #fff2d4, #ffd2a1 52%, #a9d8ee)',
    glowColor: 'rgba(255, 242, 212, 0.3)',
    imagePosition: '70% center',
    tint: 'rgba(255, 242, 212, 0.24)',
  },
  {
    id: 'ai-artist',
    title: 'AI Artist',
    description: 'Dreamlike image systems, prompt craft, and future-facing visual worlds.',
    image:
      'radial-gradient(circle at 38% 16%, rgba(242, 169, 200, 0.22), transparent 22%), radial-gradient(circle at 74% 30%, rgba(199, 182, 255, 0.24), transparent 24%), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.8',
    creatorsCount: '740K creators',
    accentGradient: 'linear-gradient(135deg, #f2a9c8, #c7b6ff 52%, #fff2d4)',
    glowColor: 'rgba(210, 164, 255, 0.34)',
    imagePosition: '52% center',
    tint: 'rgba(210, 164, 255, 0.3)',
  },
  {
    id: 'music-producer',
    title: 'Music Producer',
    description: 'Atmospheric sound identities, launch scores, and immersive sonic branding.',
    image:
      'repeating-linear-gradient(90deg, rgba(255, 248, 239, 0.08) 0 2px, transparent 2px 18px), linear-gradient(135deg, rgba(169, 216, 238, 0.16), rgba(242, 169, 200, 0.16)), url("/images/japanese-waterfall-dreamscape.png")',
    rating: '4.7',
    creatorsCount: '680K creators',
    accentGradient: 'linear-gradient(135deg, #a9d8ee, #c7b6ff 52%, #ffd2a1)',
    glowColor: 'rgba(169, 216, 238, 0.32)',
    imagePosition: '62% center',
    tint: 'rgba(169, 216, 238, 0.26)',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 42 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
}

const carouselSpring = {
  type: 'spring',
  stiffness: 120,
  damping: 18,
  mass: 0.8,
}

function AmbientWorld() {
  return (
    <div className="ambient-world" aria-hidden="true">
      <img
        className="world-image parallax-layer"
        data-speed="-10"
        src="/images/japanese-waterfall-dreamscape.png"
        alt=""
      />
      <div className="world-overlay" />
      <div className="forest-silhouette forest-back parallax-layer" data-speed="-18" />
      <div className="forest-silhouette forest-front parallax-layer" data-speed="-4" />
      <div className="waterfall-glow parallax-layer" data-speed="-7" />
      <div className="waterfall-stream parallax-layer" data-speed="-2" />
      <div className="light-rays" />
      <div className="fog-field fog-one" />
      <div className="fog-field fog-two" />
      <div className="particle-field" />
      <div className="vignette" />
    </div>
  )
}

function SiteNav() {
  return (
    <header className="site-nav">
      <a className="brand-mark" href="#top" aria-label="Mizu No Yume home">
        <span />
        Vishnu Vardhan
      </a>
      <nav className="site-links" aria-label="Primary navigation">
        <a href="#top">Home</a>
        <a href="#creators">Creators</a>
      </nav>
      <a className="nav-cta" href="#creators">
        Explore
      </a>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero-section section-panel" id="top">
      <motion.div
        className="hero-copy"
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <p className="kicker">Premium creator discovery</p>
        <h1>Find the right creative talent for every project.</h1>
        <p>
          Explore curated creator categories across design, content, video,
          motion, photography, AI art, and music production through an elegant
          cinematic browsing experience.
        </p>
        <div className="hero-actions">
          <a className="premium-button" href="#creators">
            Explore Creators
          </a>
        </div>
      </motion.div>

    </section>
  )
}

function CreatorCategorySlider() {
  const [activeIndex, setActiveIndex] = useState(0)

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? creatorsData.length - 1 : current - 1,
    )
  }

  const goToNext = () => {
    setActiveIndex((current) =>
      current === creatorsData.length - 1 ? 0 : current + 1,
    )
  }

  const getOffset = (index) => {
    const rawOffset = index - activeIndex
    const half = creatorsData.length / 2

    if (rawOffset > half) {
      return rawOffset - creatorsData.length
    }

    if (rawOffset < -half) {
      return rawOffset + creatorsData.length
    }

    return rawOffset
  }

  const getCardMotion = (offset) => {
    const depth = Math.min(Math.abs(offset), 3)

    if (offset === 0) {
      return {
        x: 0,
        z: 120,
        rotateY: 0,
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
      }
    }

    if (offset === -1) {
      return {
        x: -220,
        z: -100,
        rotateY: 30,
        scale: 0.82,
        opacity: 0.45,
        filter: 'blur(2px)',
      }
    }

    if (offset === 1) {
      return {
        x: 220,
        z: -100,
        rotateY: -30,
        scale: 0.82,
        opacity: 0.45,
        filter: 'blur(2px)',
      }
    }

    return {
      x: offset < 0 ? -395 : 395,
      z: -230,
      rotateY: offset < 0 ? 42 : -42,
      scale: 0.68,
      opacity: depth > 2 ? 0 : 0.2,
      filter: 'blur(4px)',
    }
  }

  return (
    <section className="creator-slider-section section-panel" id="creators">
      <motion.div
        className="section-heading creator-slider-heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={fadeUp}
      >
        <p className="kicker">Creator categories</p>
        <h2>
          Explore millions <span>of creators</span>
        </h2>
        <p>
          Browse talented professionals across creative disciplines and discover
          the perfect creator for your next project.
        </p>
      </motion.div>

      <div className="creator-slider-atmosphere" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <motion.div
        className="creator-carousel-stage"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.16}
        onDragEnd={(_, info) => {
          if (info.offset.x < -70) {
            goToNext()
          } else if (info.offset.x > 70) {
            goToPrevious()
          }
        }}
      >
        {creatorsData.map((category, index) => {
          const offset = getOffset(index)
          const isActive = offset === 0
          const depth = Math.min(Math.abs(offset), 3)

          return (
            <motion.article
              className={`creator-category-card glass-panel ${
                isActive ? 'is-active' : ''
              }`}
              key={category.title}
              style={{
                '--category-tint': category.tint,
                '--category-image': category.image,
                '--accent-gradient': category.accentGradient,
                '--glow-color': category.glowColor,
                '--image-position': category.imagePosition,
                zIndex: 20 - depth,
                pointerEvents: depth > 2 ? 'none' : 'auto',
              }}
              animate={getCardMotion(offset)}
              transition={carouselSpring}
              onClick={() => setActiveIndex(index)}
            >
              <div className="creator-category-border" aria-hidden="true" />
              <div className="creator-category-image" aria-hidden="true" />
              <div className="creator-category-content">
                <div className="creator-category-stars" aria-label={`${category.rating} out of 5 rating`}>
                  <span aria-hidden="true">★★★★★</span>
                  <strong>{category.rating}</strong>
                </div>
                <div className="creator-category-meta">
                  <span>Premium talent</span>
                  <span>{category.creatorsCount}</span>
                </div>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <a className="creator-category-cta" href="#creators">
                  Discover creators
                </a>
              </div>
            </motion.article>
          )
        })}
      </motion.div>

      <div className="creator-carousel-controls" aria-label="Creator category controls">
        <button type="button" onClick={goToPrevious} aria-label="Previous category">
          <span aria-hidden="true">&lt;</span>
        </button>
        <div className="creator-carousel-count">
          <span>{String(activeIndex + 1).padStart(2, '0')}</span>
          <span>{String(creatorsData.length).padStart(2, '0')}</span>
        </div>
        <button type="button" onClick={goToNext} aria-label="Next category">
          <span aria-hidden="true">&gt;</span>
        </button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="compact-footer">
      <span>Vishnu Vardhan</span>
      <p>Premium creator discovery for modern creative projects.</p>
    </footer>
  )
}

function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      wheelMultiplier: 0.85,
    })

    let rafId

    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
    lenis.on('scroll', ScrollTrigger.update)

    const context = gsap.context(() => {
      gsap.to('.light-rays', {
        xPercent: 8,
        opacity: 0.78,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.utils.toArray('.parallax-layer').forEach((layer) => {
        const speed = Number(layer.dataset.speed || -8)

        gsap.to(layer, {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: '.dreamscape-page',
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      })

      gsap.utils.toArray('.section-panel').forEach((section) => {
        gsap.fromTo(
          section,
          { '--section-haze': 0 },
          {
            '--section-haze': 1,
            scrollTrigger: {
              trigger: section,
              start: 'top 72%',
              end: 'bottom 28%',
              scrub: true,
            },
          },
        )
      })
    })

    ScrollTrigger.refresh()

    return () => {
      cancelAnimationFrame(rafId)
      context.revert()
      lenis.destroy()
    }
  }, [])

  return (
    <main className="dreamscape-page">
      <AmbientWorld />
      <SiteNav />
      <Hero />
      <CreatorCategorySlider />
      <Footer />
    </main>
  )
}

export default Home
