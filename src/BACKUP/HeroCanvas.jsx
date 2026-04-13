import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STORY_SCREENS = [
  { src: '/assets/story/finance-budget.png', className: 'hero-stage__screen-image--budget' },
  { src: '/assets/story/finance-transactions.png', className: 'hero-stage__screen-image--transactions' },
  { src: '/assets/story/emi-form.png', className: 'hero-stage__screen-image--emi-form' },
  { src: '/assets/story/emi-deep.png', className: 'hero-stage__screen-image--emi-deep' },
]

export default function HeroCanvas({ sectionRef }) {
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const glowPinkRef = useRef(null)
  const glowCyanRef = useRef(null)
  const closedRef = useRef(null)
  const angledRef = useRef(null)
  const frontRef = useRef(null)
  const screenWrapRef = useRef(null)
  const screenRefs = useRef([])

  useLayoutEffect(() => {
    if (!sectionRef?.current || !rootRef.current) return undefined

    const ctx = gsap.context(() => {
      const screens = screenRefs.current.filter(Boolean)

      gsap.set([angledRef.current, frontRef.current, screenWrapRef.current], {
        autoAlpha: 0,
      })

      gsap.set(screens.slice(1), { autoAlpha: 0 })

      gsap.fromTo(
        stageRef.current,
        {
          autoAlpha: 0,
          x: 80,
          y: 120,
          scale: 0.9,
          rotate: -5,
        },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 1.15,
          ease: 'power3.out',
        },
      )

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.08,
        },
      })

      tl.to(
        closedRef.current,
        {
          y: -34,
          scale: 1.02,
          duration: 0.18,
          ease: 'none',
        },
        0,
      )
        .to(
          glowPinkRef.current,
          {
            scale: 1.18,
            opacity: 0.72,
            duration: 0.18,
            ease: 'none',
          },
          0,
        )
        .to(
          glowCyanRef.current,
          {
            scale: 1.16,
            opacity: 0.56,
            duration: 0.18,
            ease: 'none',
          },
          0,
        )
        .to(
          closedRef.current,
          {
            autoAlpha: 0,
            y: -84,
            scale: 0.84,
            duration: 0.14,
            ease: 'none',
          },
          0.18,
        )
        .fromTo(
          angledRef.current,
          {
            autoAlpha: 0,
            y: 88,
            rotate: -5,
            scale: 0.8,
          },
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            scale: 1,
            duration: 0.18,
            ease: 'none',
          },
          0.2,
        )
        .to(
          angledRef.current,
          {
            y: -56,
            scale: 1.08,
            autoAlpha: 0,
            duration: 0.16,
            ease: 'none',
          },
          0.4,
        )
        .fromTo(
          frontRef.current,
          {
            autoAlpha: 0,
            y: 56,
            scale: 0.82,
          },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.18,
            ease: 'none',
          },
          0.42,
        )
        .fromTo(
          screenWrapRef.current,
          {
            autoAlpha: 0,
            scale: 0.96,
          },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.14,
            ease: 'none',
          },
          0.48,
        )
        .to(screens[0], { autoAlpha: 0, duration: 0.08, ease: 'none' }, 0.64)
        .to(screens[1], { autoAlpha: 1, duration: 0.08, ease: 'none' }, 0.64)
        .to(screens[1], { autoAlpha: 0, duration: 0.08, ease: 'none' }, 0.74)
        .to(screens[2], { autoAlpha: 1, duration: 0.08, ease: 'none' }, 0.74)
        .to(screens[2], { autoAlpha: 0, duration: 0.08, ease: 'none' }, 0.84)
        .to(screens[3], { autoAlpha: 1, duration: 0.08, ease: 'none' }, 0.84)
        .to(
          frontRef.current,
          {
            x: -250,
            y: -82,
            scale: 2.9,
            duration: 0.16,
            ease: 'none',
          },
          0.84,
        )
        .to(
          screenWrapRef.current,
          {
            scale: 1.14,
            duration: 0.16,
            ease: 'none',
          },
          0.84,
        )
        .to(
          stageRef.current,
          {
            x: -44,
            y: -22,
            duration: 0.16,
            ease: 'none',
          },
          0.84,
        )
    }, rootRef)

    return () => ctx.revert()
  }, [sectionRef])

  return (
    <div ref={rootRef} className="hero-stage" aria-hidden="true">
      <div className="hero-stage__mesh hero-stage__mesh--top" />
      <div className="hero-stage__mesh hero-stage__mesh--bottom" />

      <div ref={glowPinkRef} className="hero-stage__glow hero-stage__glow--pink" />
      <div ref={glowCyanRef} className="hero-stage__glow hero-stage__glow--cyan" />

      <div ref={stageRef} className="hero-stage__device-stack">
        <div ref={closedRef} className="hero-stage__device hero-stage__device--closed">
          <img src="/assets/story/macbook-closed-raw.png" alt="" />
        </div>

        <div ref={angledRef} className="hero-stage__device hero-stage__device--angled">
          <img src="/assets/story/macbook-open-angled-raw.png" alt="" />
        </div>

        <div ref={frontRef} className="hero-stage__device hero-stage__device--front">
          <img src="/assets/story/macbook-open-front-raw.png" alt="" />

          <div ref={screenWrapRef} className="hero-stage__screen">
            {STORY_SCREENS.map((screen, index) => (
              <img
                key={screen.src}
                ref={(node) => {
                  screenRefs.current[index] = node
                }}
                className={`hero-stage__screen-image ${screen.className}`}
                src={screen.src}
                alt=""
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
