import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{ background: '#0a0a0f', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '2.5rem 0' }}>
      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>

          {/* Logo */}
          <div style={{ fontFamily: 'var(--display)', fontSize: 18, fontWeight: 700, textTransform: 'uppercase', color: '#fff', letterSpacing: '-0.5px' }}>
            <span style={{ color: 'var(--pink)' }}>&lt;</span>aman<span style={{ color: 'var(--pink)' }}>/&gt;</span>
          </div>

          {/* Copy */}
          <p style={{ fontFamily: 'var(--mono)', fontSize: 11, color: '#475569', letterSpacing: 0.5 }}>
            © 2025 buildwithaman-lab · Built with 💜 & discipline
          </p>

          {/* Links */}
          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            {[
              { href: 'https://github.com/buildwithaman-lab', icon: <FaGithub size={15} />, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/aman-jha-wfh', icon: <FaLinkedin size={15} />, label: 'LinkedIn' },
            ].map((link, i) => (
              <motion.a
                key={i}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', gap: 6,
                  fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: 2,
                  textTransform: 'uppercase', color: '#475569',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                whileHover={{ color: 'var(--pink)' }}
              >
                {link.icon} {link.label}
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </footer>
  )
}
