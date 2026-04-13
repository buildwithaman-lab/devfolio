import { motion } from 'framer-motion'

const tools = [
  {
    icon: '🧮',
    num: '01',
    name: 'EMI Calculator',
    desc: 'Helps users quickly calculate loan EMIs with a simple and clean interface. Compare flat rate vs reducing balance side-by-side with clear breakdowns.',
    tech: ['HTML', 'CSS', 'JS'],
    features: ['Flat vs Reducing comparison', 'Interactive sliders', 'Savings breakdown'],
    link: '/tools/emi-calculator/index.html',
    color: 'var(--pink)',
    live: true,
  },
  {
    icon: '💰',
    num: '02',
    name: 'Finance Tracker',
    desc: 'Track income and expenses category-wise with visual charts and export functionality. All data stays in your browser — private and fast.',
    tech: ['HTML', 'CSS', 'JS', 'Chart.js'],
    features: ['Income & expense tracking', 'Category-wise charts', 'CSV & PDF export'],
    link: '/tools/finance-tracker/index.html',
    color: 'var(--cyan)',
    live: true,
  },
  {
    icon: '⚙️',
    num: '03',
    name: 'More Coming Soon...',
    desc: 'Currently working on new projects to expand the portfolio. Finance tools, productivity apps, and AI-powered experiences — stay tuned.',
    tech: ['React', 'AI', 'TBD'],
    features: ['In active development', 'Finance & productivity focus', 'AI-powered experiences'],
    link: null,
    color: 'rgba(120,120,140,1)',
    live: false,
  },
]

export default function Projects() {
  return (
    <section
      id="tools"
      style={{
        padding: '140px 0',
        background: 'linear-gradient(180deg, #f0f4ff 0%, #fff 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Big background number */}
      <div style={{
        position: 'absolute',
        top: '-2rem',
        left: '-1rem',
        fontFamily: 'var(--display)',
        fontSize: 'clamp(10rem, 25vw, 22rem)',
        fontWeight: 700,
        color: 'rgba(0,229,255,0.05)',
        lineHeight: 1,
        pointerEvents: 'none',
        userSelect: 'none',
        letterSpacing: '-5px',
      }}>02</div>

      <div style={{ maxWidth: 1300, margin: '0 auto', padding: '0 2rem' }}>

        {/* Head */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: '5rem' }}
        >
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: 'var(--pink)', marginBottom: '1rem' }}>
            02 // projects
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <h2 style={{
              fontFamily: 'var(--display)',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: '-2px',
              textTransform: 'uppercase',
              color: 'var(--dark)',
            }}>
              REAL TOOLS.<br />
              <span style={{ WebkitTextStroke: '2px var(--pink)', color: 'transparent' }}>REAL CODE.</span>
            </h2>
            <p style={{ fontFamily: 'var(--mono)', fontSize: 12, color: '#6b7280', maxWidth: 280, lineHeight: 1.7 }}>
              Actually useful. Fully self-built from logic to design.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
          {tools.map((tool, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              style={{
                background: '#fff',
                border: '1.5px solid rgba(0,0,0,0.07)',
                borderRadius: 24,
                padding: '2.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.2rem',
                position: 'relative',
                overflow: 'hidden',
                transition: 'border-color 0.3s, box-shadow 0.3s, transform 0.3s',
              }}
              whileHover={{
                y: -8,
                borderColor: tool.color,
                boxShadow: `0 20px 60px ${tool.color}20`,
              }}
            >
              {/* Top shine */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                background: `linear-gradient(90deg, transparent, ${tool.color}, transparent)`,
                opacity: 0,
              }} />

              {/* Number */}
              <div style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                fontFamily: 'var(--display)',
                fontSize: '5rem',
                fontWeight: 700,
                color: 'rgba(0,0,0,0.04)',
                lineHeight: 1,
                letterSpacing: '-3px',
              }}>{tool.num}</div>

              {/* Icon */}
              <div style={{
                width: 56, height: 56,
                borderRadius: 16,
                background: `${tool.color}15`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 26,
              }}>
                {tool.icon}
              </div>

              {/* Badge */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  fontFamily: 'var(--mono)', fontSize: 9, letterSpacing: 2,
                  textTransform: 'uppercase', padding: '3px 10px', borderRadius: 100,
                  background: tool.live ? 'rgba(16,185,129,0.1)' : 'rgba(120,120,140,0.1)',
                  color: tool.live ? '#10b981' : '#888',
                  border: `1px solid ${tool.live ? 'rgba(16,185,129,0.25)' : 'rgba(120,120,140,0.25)'}`,
                }}>{tool.live ? 'Live' : 'In Progress'}</span>
              </div>

              {/* Name */}
              <h3 style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(1.4rem, 3vw, 1.8rem)',
                fontWeight: 700,
                letterSpacing: '-0.5px',
                textTransform: 'uppercase',
                color: 'var(--dark)',
                lineHeight: 1.1,
              }}>{tool.name}</h3>

              {/* Desc */}
              <p style={{ fontFamily: 'var(--mono)', fontSize: 12, lineHeight: 1.8, color: '#6b7280', flexGrow: 1 }}>
                {tool.desc}
              </p>

              {/* Tech */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {tool.tech.map((t, j) => (
                  <span key={j} style={{
                    fontFamily: 'var(--mono)', fontSize: 10, letterSpacing: 1,
                    padding: '4px 10px', borderRadius: 6,
                    color: tool.color,
                    background: `${tool.color}12`,
                    border: `1px solid ${tool.color}30`,
                  }}>{t}</span>
                ))}
              </div>

              {/* Features */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {tool.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--mono)', fontSize: 11, color: '#6b7280' }}>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: tool.color, flexShrink: 0 }} />
                    {f}
                  </div>
                ))}
              </div>

              {/* Button */}
              {tool.live ? (
                <motion.a
                  href={tool.link}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    marginTop: 'auto',
                    padding: '14px 0',
                    borderRadius: 100,
                    fontFamily: 'var(--display)',
                    fontSize: 13,
                    fontWeight: 600,
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    color: tool.color,
                    border: `2px solid ${tool.color}40`,
                    textDecoration: 'none',
                    transition: 'all 0.25s',
                  }}
                  whileHover={{
                    background: tool.color,
                    color: '#fff',
                    borderColor: tool.color,
                  }}
                >
                  Launch Tool →
                </motion.a>
              ) : (
                <div style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  marginTop: 'auto',
                  padding: '14px 0',
                  borderRadius: 100,
                  fontFamily: 'var(--display)',
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: 'rgba(120,120,140,0.5)',
                  border: '2px solid rgba(120,120,140,0.15)',
                  cursor: 'not-allowed',
                }}>
                  Coming Soon...
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
