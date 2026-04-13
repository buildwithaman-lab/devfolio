import { motion as Motion } from 'framer-motion'
import HeroTerminal from './HeroTerminal'

export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section id="home" className="hero-split">
      {/* Background mesh / decoration */}
      <div className="hero-split__mesh hero-split__mesh--top" />
      <div className="hero-split__mesh hero-split__mesh--bottom" />
      <div className="hero-split__gradient" />

      <div className="hero-split__inner">
        {/* ── LEFT: Text content ── */}
        <div className="hero-split__text">
          <Motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.06 }}
            className="hero-split__eyebrow"
          >
            <span className="hero-split__eyebrow-dot" />
            Full-Stack Developer
          </Motion.div>

          <div style={{ overflow: 'hidden' }}>
            <Motion.h1
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="hero-split__title"
            >
              I BUILD
            </Motion.h1>
          </div>

          <div style={{ overflow: 'hidden' }}>
            <Motion.h1
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hero-split__title hero-split__title--stroke"
            >
              DIGITAL
            </Motion.h1>
          </div>

          <div style={{ overflow: 'hidden' }}>
            <Motion.h1
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="hero-split__title"
            >
              EXPERIENCES.
            </Motion.h1>
          </div>

          <Motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.5 }}
            className="hero-split__paragraph"
          >
            Crafting high-performance web apps with modern frameworks,
            clean architecture, and pixel-perfect interfaces that users love.
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.6 }}
            className="hero-split__actions"
          >
            <button onClick={() => scrollTo('#projects')} className="cta-button cta-button--primary">
              Explore Projects
            </button>
            <button onClick={() => scrollTo('#contact')} className="cta-button cta-button--secondary">
              Get In Touch
            </button>
          </Motion.div>
        </div>

        {/* ── RIGHT: 3D Terminal ── */}
        <Motion.div
          initial={{ opacity: 0, x: 60, rotateY: -8 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="hero-split__terminal-side"
        >
          <HeroTerminal />
        </Motion.div>
      </div>
    </section>
  )
}
