import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { useState, useEffect } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.querySelector(id)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' })
  }

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        padding: scrolled ? '0.7rem 0 0' : '1rem 0 0',
      }}
    >
      <div style={{
        maxWidth: 1300,
        margin: '0 auto',
        padding: '0 1.5rem',
      }}>
        <div style={{
        padding: '1rem 1.6rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '2rem',
        borderRadius: 999,
        background: scrolled
          ? 'linear-gradient(135deg, rgba(255,255,255,0.62) 0%, rgba(240,244,255,0.48) 100%)'
          : 'linear-gradient(135deg, rgba(255,255,255,0.36) 0%, rgba(240,244,255,0.18) 100%)',
        border: scrolled
          ? '1px solid rgba(255,255,255,0.52)'
          : '1px solid rgba(255,255,255,0.34)',
        boxShadow: scrolled
          ? '0 18px 40px rgba(85, 96, 128, 0.18), inset 0 1px 0 rgba(255,255,255,0.42)'
          : '0 12px 30px rgba(85, 96, 128, 0.12), inset 0 1px 0 rgba(255,255,255,0.28)',
        backdropFilter: 'blur(24px) saturate(165%)',
        WebkitBackdropFilter: 'blur(24px) saturate(165%)',
      }}>

        {/* Logo */}
        <div
          onClick={scrollToTop}
          style={{
            fontFamily: 'var(--display)',
            fontSize: 22,
            fontWeight: 700,
            color: 'var(--dark)',
            letterSpacing: '-0.5px',
            textTransform: 'uppercase',
          }}
        >
          <span style={{ color: 'var(--pink)' }}>&lt;</span>
          aman
          <span style={{ color: 'var(--pink)' }}>/&gt;</span>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          {[
            { label: 'About',    id: '#about' },
            { label: 'Projects', id: '#tools' },
            { label: 'Stack',    id: '#stack' },
            { label: 'Contact',  id: '#contact' },
          ].map((item) => (
            <motion.button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              style={{
                fontFamily: 'var(--display)',
                fontSize: 13,
                fontWeight: 600,
                letterSpacing: 1,
                textTransform: 'uppercase',
                color: 'var(--text2)',
                background: scrolled ? 'rgba(255,255,255,0.16)' : 'transparent',
                border: 'none',
                position: 'relative',
                borderRadius: 999,
                padding: '0.55rem 0.9rem',
              }}
              whileHover={{ color: 'var(--dark)', y: -1 }}
            >
              {item.label}
              <motion.span
                style={{
                  position: 'absolute',
                  bottom: 6, left: 12, right: 12,
                  height: 2,
                  width: 'calc(100% - 24px)',
                  background: 'var(--pink)',
                  borderRadius: 2,
                  transformOrigin: 'left center',
                }}
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.25 }}
              />
            </motion.button>
          ))}
        </nav>

        {/* Socials + CTA */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <a href="https://github.com/buildwithaman-lab" target="_blank" rel="noreferrer"
            style={{ color: 'var(--text2)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--dark)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
          >
            <FaGithub size={20} />
          </a>
          <a href="https://www.linkedin.com/in/aman-jha-wfh" target="_blank" rel="noreferrer"
            style={{ color: 'var(--text2)', transition: 'color 0.2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--pink)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
          >
            <FaLinkedin size={20} />
          </a>

          <motion.button
            onClick={() => scrollTo('#contact')}
            className="cta-button cta-button--primary cta-button--sm"
            style={{ marginLeft: 8 }}
            whileTap={{ scale: 0.98 }}
          >
            Hire Me
          </motion.button>
        </div>
      </div>
      </div>
    </header>
  )
}
