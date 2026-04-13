import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stacks = [
  { icon: '/assets/stack/gemini-real.jpg', name: 'Gemini', color: '0,229,255', blurb: 'Fast ideation and prompt iteration.', plate: 'light', fit: 'contain' },
  { icon: '/assets/stack/replit-real.png', name: 'Replit', color: '255,95,31', blurb: 'Prototype loops and instant deploy energy.', plate: 'dark', fit: 'contain' },
  { icon: '/assets/stack/21stdev-real.png', name: '21st.dev', color: '255,45,120', blurb: 'Taste, references, and interface inspiration.', plate: 'dark', fit: 'contain' },
  { icon: '/assets/stack/spline-real.jpg', name: 'Spline', color: '0,229,255', blurb: 'Spatial direction and motion-forward scenes.', plate: 'dark', fit: 'cover' },
  { icon: '/assets/stack/vercel-real.png', name: 'Vercel', color: '255,255,255', blurb: 'Shipping, previews, and clean production flow.', plate: 'dark', fit: 'contain' },
  { icon: '/assets/stack/supabase-real.jpg', name: 'Supabase', color: '62,207,142', blurb: 'Backend scaffolding that moves quickly.', plate: 'dark', fit: 'contain' },
  { icon: '/assets/stack/framer-motion-real.png', name: 'Framer Motion', color: '123,92,255', blurb: 'Smooth transitions and micro-interactions.', plate: 'light', fit: 'contain' },
  { icon: '/assets/stack/shadcn-ui-real.png', name: 'shadcn/ui', color: '255,45,120', blurb: 'Composable UI blocks with strong defaults.', plate: 'light', fit: 'contain' },
  { icon: '/assets/stack/github-real.png', name: 'GitHub', color: '255,255,255', blurb: 'Versioning, review, and disciplined shipping.', plate: 'light', fit: 'contain' },
]

export default function Stack() {
  const sectionRef = useRef(null)
  const carouselRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useLayoutEffect(() => {
    if (!sectionRef.current || !carouselRef.current) return undefined

    const ctx = gsap.context(() => {
      let currentIndex = 0
      const rotationState = { value: 0 }
      const step = 360 / stacks.length

      const getFrontIndex = (rotation) => {
        let closestIndex = 0
        let closestAngle = Number.POSITIVE_INFINITY

        stacks.forEach((_, index) => {
          const rawAngle = rotation + index * step
          const normalizedAngle = ((((rawAngle % 360) + 540) % 360) - 180)
          const distance = Math.abs(normalizedAngle)

          if (distance < closestAngle) {
            closestAngle = distance
            closestIndex = index
          }
        })

        return closestIndex
      }

      gsap.set(carouselRef.current, {
        rotateX: -14,
        rotateY: 0,
        transformPerspective: 1400,
        transformStyle: 'preserve-3d',
        force3D: true,
      })

      gsap.to(carouselRef.current, {
        rotateY: 360,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1800',
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            rotationState.value = self.progress * 360
            const nextIndex = getFrontIndex(rotationState.value)
            if (nextIndex !== currentIndex) {
              currentIndex = nextIndex
              setActiveIndex(nextIndex)
            }
          },
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const active = stacks[activeIndex]

  return (
    <section
      ref={sectionRef}
      id="stack"
      style={{
        position: 'relative',
        background: '#040406',
        color: '#fff',
      }}
    >
      <div className="stack-layout">
        <div className="stack-copy">
          <div
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              letterSpacing: 3,
              textTransform: 'uppercase',
              color: 'var(--pink)',
              marginBottom: '0.55rem',
            }}
          >
            03 // rotating tool stack
          </div>

          <h2
            style={{
              fontFamily: 'var(--display)',
              fontSize: 'clamp(2.45rem, 5.4vw, 4.6rem)',
              fontWeight: 700,
              lineHeight: 0.86,
              letterSpacing: '-2px',
              textTransform: 'uppercase',
              margin: 0,
              marginBottom: '0.65rem',
            }}
          >
            FULL STACK
            <br />
            <span style={{ WebkitTextStroke: '2px var(--pink)', color: 'transparent' }}>IN MOTION.</span>
          </h2>

          <p
            style={{
              margin: 0,
              marginBottom: '0.9rem',
              fontFamily: 'var(--mono)',
              fontSize: 13,
              lineHeight: 1.62,
              color: 'rgba(226,232,240,0.7)',
            }}
          >
            Scroll here and the page pauses first. The entire stack rotates one full clockwise turn,
            then the rest of the site continues below.
          </p>

          <div
            className="stack-copy__info"
            style={{
              borderRadius: 24,
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))',
              padding: '0.9rem 1rem 0.9rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.22)',
            }}
          >
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 18,
                display: 'grid',
                placeItems: 'center',
                background: `radial-gradient(circle, rgba(${active.color},0.22) 0%, rgba(${active.color},0.08) 72%, rgba(255,255,255,0.02) 100%)`,
                border: `1px solid rgba(${active.color},0.28)`,
                marginBottom: '1rem',
              }}
            >
              <div className={`stack-rotator__active-chip stack-rotator__active-chip--${active.plate}`}>
                <img
                  src={active.icon}
                  alt={active.name}
                  style={{ width: 34, height: 34, objectFit: active.fit }}
                />
              </div>
            </div>

            <div
              style={{
                fontFamily: 'var(--display)',
                fontSize: 24,
                letterSpacing: 1,
                textTransform: 'uppercase',
                marginBottom: '0.5rem',
              }}
            >
              {active.name}
            </div>

            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 12,
                lineHeight: 1.8,
                color: 'rgba(226,232,240,0.68)',
              }}
            >
              {active.blurb}
            </div>
          </div>
        </div>

        <div className="stack-stage">
          <div className="stack-rotator">
            <div className="stack-rotator__glow stack-rotator__glow--pink" />
            <div className="stack-rotator__glow stack-rotator__glow--cyan" />

            <div ref={carouselRef} className="stack-rotator__inner">
              {stacks.map((stack, index) => (
                <div
                  key={stack.name}
                  className="stack-rotator__card"
                  style={{
                    '--index': index,
                    '--quantity': stacks.length,
                    '--color-card': stack.color,
                  }}
                >
                  <div className="stack-rotator__card-shell">
                    <div className={`stack-rotator__card-media stack-rotator__card-media--${stack.plate}`}>
                      <div className="stack-rotator__card-aura" />
                      <img
                        className="stack-rotator__image"
                        src={stack.icon}
                        alt={stack.name}
                        style={{ objectFit: stack.fit }}
                      />
                    </div>
                    <div className="stack-rotator__card-label">{stack.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
