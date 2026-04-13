import { motion as Motion } from 'framer-motion'

export default function HeroOverlay({ onPrimaryClick, onSecondaryClick }) {
  return (
    <div className="hero-story__overlay">
      <div className="hero-story__overlay-inner">
        <div className="hero-story__copy">
          <Motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.06 }}
            className="hero-story__eyebrow"
          >
            <span className="hero-story__eyebrow-dot" />
            handheld launch sequence
          </Motion.div>

          <div style={{ overflow: 'hidden' }}>
            <Motion.h1
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="hero-story__title"
            >
              OPEN THE
            </Motion.h1>
          </div>

          <div style={{ overflow: 'hidden' }}>
            <Motion.h1
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="hero-story__title hero-story__title--stroke"
            >
              PORTFOLIO,
            </Motion.h1>
          </div>

          <div style={{ overflow: 'hidden' }}>
            <Motion.h1
              initial={{ y: '110%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.9, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="hero-story__title"
            >
              SCROLL INSIDE.
            </Motion.h1>
          </div>

          <Motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.5 }}
            className="hero-story__paragraph"
          >
            A handheld MacBook launch, a wake-up screen, and a zoom into the systems I build.
            Scroll down and the story moves from object to interface to the work itself.
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.74, delay: 0.6 }}
            className="hero-story__actions"
          >
            <button onClick={onPrimaryClick} className="cta-button cta-button--primary">
              Explore Projects
            </button>
            <button onClick={onSecondaryClick} className="cta-button cta-button--secondary">
              Get In Touch
            </button>
          </Motion.div>
        </div>
      </div>
    </div>
  )
}
