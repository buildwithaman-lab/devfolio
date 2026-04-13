// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

const cards = [
  {
    icon: '🎓',
    title: 'Education',
    text: 'BCom (Hons) · University of Delhi · CA Foundation Aspirant',
    glow: 'rgba(255,45,120,0.16)',
    tint: 'rgba(255,45,120,0.12)',
  },
  {
    icon: '💻',
    title: 'Focus',
    text: 'Financial Web Tools · Clean UI · Practical Code',
    glow: 'rgba(0,229,255,0.16)',
    tint: 'rgba(0,229,255,0.12)',
  },
  {
    icon: '📍',
    title: 'Location',
    text: 'New Delhi, India · Open to Remote Internships',
    glow: 'rgba(255,143,31,0.16)',
    tint: 'rgba(255,143,31,0.12)',
  },
]

const paras = [
  <>I'm a CA aspirant and a BCom (Hons) student at <strong style={{ color: '#0a0a0f', fontWeight: 700 }}>University of Delhi</strong> — building practical web projects alongside my academic journey.</>,
  <>I focus on finance and productivity tools — clean, interactive experiences that solve real-world problems. Every project I ship is fully built by me, from logic to design.</>,
  <>I enjoy using modern tools and AI to move fast and ship things that actually work. Same discipline as CA prep — show up every day, stay consistent.</>,
]

export default function About() {
  return (
    <section
      id="about"
      style={{
        padding: '140px 0',
        background: '#fff',
        borderTop: '1px solid rgba(0,0,0,0.06)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute',
        top: '-2rem',
        right: '-1rem',
        fontFamily: 'var(--display)',
        fontSize: 'clamp(10rem, 25vw, 22rem)',
        fontWeight: 700,
        color: 'rgba(255,45,120,0.04)',
        lineHeight: 1,
        pointerEvents: 'none',
        userSelect: 'none',
        letterSpacing: '-5px',
      }}>01</div>

      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          style={{ marginBottom: '4rem' }}
        >
          <div style={{
            fontFamily: 'var(--mono)',
            fontSize: 11,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'var(--pink)',
            marginBottom: '1rem',
          }}>
            01 // about
          </div>
          <h2 style={{
            fontFamily: 'var(--display)',
            fontSize: 'clamp(3rem, 7vw, 6rem)',
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: '-2px',
            textTransform: 'uppercase',
            color: 'var(--dark)',
          }}>
            WHO
            <br />
            <span style={{ WebkitTextStroke: '2px var(--pink)', color: 'transparent' }}>AM I</span>
          </h2>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          <div style={{ gridColumn: 'span 1' }}>
            {paras.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 13,
                  lineHeight: 1.9,
                  color: '#6b7280',
                  marginBottom: '1.4rem',
                }}
              >
                {para}
              </motion.p>
            ))}

            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '120px' }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              style={{ height: 3, background: 'var(--pink)', borderRadius: 2, marginTop: '2rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, x: 18, y: 10 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.42, delay: i * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  background: 'linear-gradient(180deg, rgba(248,249,255,0.98), rgba(244,246,255,0.94))',
                  border: '1.5px solid rgba(0,0,0,0.07)',
                  borderRadius: 22,
                  padding: '1.25rem 1.35rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  transition: 'border-color 0.25s, transform 0.25s, box-shadow 0.25s',
                  boxShadow: '0 16px 34px rgba(120, 132, 173, 0.08)',
                }}
              >
                <motion.div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: '-20% auto auto -10%',
                    width: 160,
                    height: 160,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${card.tint} 0%, rgba(255,255,255,0) 72%)`,
                    pointerEvents: 'none',
                  }}
                  whileHover={{ scale: 1.14, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                />

                <motion.div
                  whileHover={{ rotate: [-4, 4, 0], scale: 1.08 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 16,
                    flexShrink: 0,
                    display: 'grid',
                    placeItems: 'center',
                    background: `linear-gradient(180deg, rgba(255,255,255,0.95), ${card.glow})`,
                    border: '1px solid rgba(255,255,255,0.8)',
                    boxShadow: `0 10px 22px ${card.glow}, inset 0 1px 0 rgba(255,255,255,0.95)`,
                    fontSize: 24,
                  }}
                >
                  {card.icon}
                </motion.div>

                <div>
                  <div style={{
                    fontFamily: 'var(--display)',
                    fontSize: 11,
                    letterSpacing: 2,
                    textTransform: 'uppercase',
                    color: 'var(--pink)',
                    marginBottom: 6,
                  }}>
                    {card.title}
                  </div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#6b7280', lineHeight: 1.7 }}>
                    {card.text}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
