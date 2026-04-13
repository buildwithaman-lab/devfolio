import { useState, useEffect, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'

const steps = [
  { pct: 20, text: 'loading assets...' },
  { pct: 55, text: 'building ui...' },
  { pct: 80, text: 'warming interactions...' },
  { pct: 100, text: 'launch ready' },
]

const squarePalette = [
  'linear-gradient(135deg, rgba(255,45,120,1), rgba(255,111,166,0.9))',
  'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(227,232,255,0.92))',
  'linear-gradient(135deg, rgba(0,229,255,0.95), rgba(111,246,255,0.85))',
  'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(227,232,255,0.92))',
  'linear-gradient(135deg, rgba(255,45,120,1), rgba(255,111,166,0.9))',
  'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(227,232,255,0.92))',
  'linear-gradient(135deg, rgba(0,229,255,0.95), rgba(111,246,255,0.85))',
  'linear-gradient(135deg, rgba(255,255,255,0.98), rgba(227,232,255,0.92))',
]

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [text, setText] = useState('initializing...')
  const [hidden, setHidden] = useState(false)
  const stepIdxRef = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      if (stepIdxRef.current >= steps.length) {
        clearInterval(interval)
        setTimeout(() => {
          setHidden(true)
          onComplete?.()
        }, 420)
        return
      }

      const step = steps[stepIdxRef.current]
      setProgress(step.pct)
      setText(step.text)
      stepIdxRef.current += 1
    }, 420)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <AnimatePresence>
      {!hidden && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            background:
              'radial-gradient(circle at 72% 22%, rgba(0,229,255,0.11), transparent 22%), radial-gradient(circle at 28% 78%, rgba(255,45,120,0.16), transparent 26%), #050507',
            transition: 'opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <style>
            {`
              @keyframes loader-square-animation {
                0%, 10.5% { left: 0; top: 0; }
                12.5%, 23% { left: 32px; top: 0; }
                25%, 35.5% { left: 64px; top: 0; }
                37.5%, 48% { left: 64px; top: 32px; }
                50%, 60.5% { left: 32px; top: 32px; }
                62.5%, 73% { left: 32px; top: 64px; }
                75%, 85.5% { left: 0; top: 64px; }
                87.5%, 98% { left: 0; top: 32px; }
                100% { left: 0; top: 0; }
              }
            `}
          </style>

          <div
            style={{
              width: 'min(92vw, 340px)',
              padding: '2rem 1.7rem 1.55rem',
              borderRadius: 28,
              border: '1px solid rgba(255,255,255,0.1)',
              background:
                'linear-gradient(180deg, rgba(255,255,255,0.07), rgba(255,255,255,0.03))',
              boxShadow:
                '0 30px 70px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12), 0 0 80px rgba(255,45,120,0.08)',
              backdropFilter: 'blur(18px)',
              WebkitBackdropFilter: 'blur(18px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1.35rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--display)',
                  fontSize: 26,
                  fontWeight: 700,
                  letterSpacing: '-1px',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                }}
              >
                <span style={{ color: 'var(--pink)' }}>&lt;</span>aman<span style={{ color: 'var(--pink)' }}>/&gt;</span>
              </div>

              <div
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: 'uppercase',
                  color: 'rgba(226,232,240,0.62)',
                }}
              >
                loading
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                placeItems: 'center',
                marginBottom: '1.4rem',
              }}
            >
              <div
                style={{
                  position: 'relative',
                  width: 96,
                  height: 96,
                  transform: 'rotate(45deg)',
                }}
              >
                {squarePalette.map((background, index) => (
                  <span
                    key={index}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: 28,
                      height: 28,
                      margin: 2,
                      borderRadius: 8,
                      background,
                      boxShadow:
                        background.includes('255,45,120')
                          ? '0 0 18px rgba(255,45,120,0.42)'
                          : background.includes('0,229,255')
                            ? '0 0 18px rgba(0,229,255,0.32)'
                            : '0 0 16px rgba(255,255,255,0.18)',
                      animation: 'loader-square-animation 10s ease-in-out infinite both',
                      animationDelay: `${-1.25 * index}s`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              style={{
                width: '100%',
                height: 4,
                borderRadius: 999,
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.08)',
                marginBottom: '0.85rem',
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${progress}%`,
                  borderRadius: 999,
                  background:
                    'linear-gradient(90deg, rgba(255,45,120,1) 0%, rgba(255,111,166,0.95) 45%, rgba(0,229,255,0.92) 100%)',
                  boxShadow:
                    '0 0 18px rgba(255,45,120,0.34), 0 0 24px rgba(0,229,255,0.18)',
                  transition: 'width 220ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.8rem',
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--mono)',
                  fontSize: 10,
                  letterSpacing: 2.4,
                  textTransform: 'uppercase',
                  color: 'rgba(226,232,240,0.72)',
                }}
              >
                {text}
              </p>

              <div
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 11,
                  letterSpacing: 1,
                  color: '#ffffff',
                }}
              >
                {progress}%
              </div>
            </div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
