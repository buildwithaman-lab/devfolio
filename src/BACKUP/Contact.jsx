import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: '140px 0',
        background: 'linear-gradient(160deg, #f0f4ff 0%, #ffe8f4 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Big background number */}
      <div style={{
        position: 'absolute', bottom: '-3rem', left: '-1rem',
        fontFamily: 'var(--display)',
        fontSize: 'clamp(10rem, 25vw, 22rem)',
        fontWeight: 700,
        color: 'rgba(255,45,120,0.05)',
        lineHeight: 1, pointerEvents: 'none', userSelect: 'none', letterSpacing: '-5px',
      }}>04</div>

      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--pink)', marginBottom: '1.5rem' }}>
            04 // contact
          </div>

          <h2 style={{
            fontFamily: 'var(--display)',
            fontSize: 'clamp(3.5rem, 9vw, 8rem)',
            fontWeight: 700, lineHeight: 0.92, letterSpacing: '-3px',
            textTransform: 'uppercase',
            color: 'var(--dark)',
            marginBottom: '2rem',
          }}>
            LET'S BUILD<br />
            <span style={{ WebkitTextStroke: '2px var(--pink)', color: 'transparent' }}>SOMETHING.</span>
          </h2>

          <p style={{ fontFamily: 'var(--mono)', fontSize: 13, color: '#6b7280', lineHeight: 1.8, maxWidth: 480, marginBottom: '3.5rem' }}>
            Open to remote internships, collaborations, and freelance projects.
            If you need a developer who ships — reach out.
          </p>

          {/* Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>

            <motion.a
              href="mailto:buildwithaman.lab@gmail.com"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '16px 36px', borderRadius: 100,
                fontFamily: 'var(--display)', fontSize: 14, fontWeight: 600,
                letterSpacing: 1, textTransform: 'uppercase',
                background: 'var(--pink)', color: '#fff',
                textDecoration: 'none',
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 10px 40px rgba(255,45,120,0.3)' }}
              whileTap={{ scale: 0.97 }}
            >
              <MdEmail size={18} /> Send Email
            </motion.a>

            <motion.a
              href="https://github.com/buildwithaman-lab"
              target="_blank" rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '14px 36px', borderRadius: 100,
                fontFamily: 'var(--display)', fontSize: 14, fontWeight: 600,
                letterSpacing: 1, textTransform: 'uppercase',
                background: 'transparent', color: 'var(--dark)',
                border: '2px solid rgba(0,0,0,0.15)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              whileHover={{ borderColor: 'var(--dark)', scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaGithub size={18} /> GitHub
            </motion.a>

            <motion.a
              href="https://www.linkedin.com/in/aman-jha-wfh"
              target="_blank" rel="noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '14px 36px', borderRadius: 100,
                fontFamily: 'var(--display)', fontSize: 14, fontWeight: 600,
                letterSpacing: 1, textTransform: 'uppercase',
                background: 'transparent', color: 'var(--dark)',
                border: '2px solid rgba(0,0,0,0.15)',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
              whileHover={{ borderColor: '#0077b5', color: '#0077b5', scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaLinkedin size={18} /> LinkedIn
            </motion.a>

          </div>
        </motion.div>
      </div>
    </section>
  )
}
