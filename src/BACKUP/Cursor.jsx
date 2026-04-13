import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden]     = useState(false)
  const [clicking, setClicking] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    let dotX = 0, dotY = 0
    let ringX = 0, ringY = 0
    let animId

    const onMove = (e) => {
      dotX = e.clientX
      dotY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.left = dotX + 'px'
        dotRef.current.style.top  = dotY + 'px'
      }
    }

    const animate = () => {
      ringX += (dotX - ringX) * 0.12
      ringY += (dotY - ringY) * 0.12
      if (ringRef.current) {
        ringRef.current.style.left = ringX + 'px'
        ringRef.current.style.top  = ringY + 'px'
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    const hoverSel = 'a, button'
    const onOver   = (e) => { if (e.target.closest(hoverSel)) setHovering(true) }
    const onOut    = (e) => { if (e.target.closest(hoverSel)) setHovering(false) }
    const onLeave  = () => setHidden(true)
    const onEnter  = () => setHidden(false)
    const onDown   = () => setClicking(true)
    const onUp     = () => setClicking(false)

    document.addEventListener('mousemove',  onMove)
    document.addEventListener('mouseover',  onOver)
    document.addEventListener('mouseout',   onOut)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    document.addEventListener('mousedown',  onDown)
    document.addEventListener('mouseup',    onUp)

    return () => {
      cancelAnimationFrame(animId)
      document.removeEventListener('mousemove',  onMove)
      document.removeEventListener('mouseover',  onOver)
      document.removeEventListener('mouseout',   onOut)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
      document.removeEventListener('mousedown',  onDown)
      document.removeEventListener('mouseup',    onUp)
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          pointerEvents: 'none',
          zIndex: 99999,
          width: clicking ? '4px' : '7px',
          height: clicking ? '4px' : '7px',
          borderRadius: '50%',
          background: 'var(--pink)',
          transform: 'translate(-50%, -50%)',
          boxShadow: '0 0 10px var(--pink)',
          opacity: hidden ? 0 : 1,
          transition: 'opacity 0.2s, width 0.15s, height 0.15s, box-shadow 0.2s',
        }}
      />

      {/* Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0, left: 0,
          pointerEvents: 'none',
          zIndex: 99998,
          width:  hovering ? '52px' : clicking ? '24px' : '34px',
          height: hovering ? '52px' : clicking ? '24px' : '34px',
          borderRadius: '50%',
          border: `2px solid ${hovering ? 'var(--pink)' : 'rgba(255,45,120,0.4)'}`,
          background: hovering ? 'rgba(255,45,120,0.06)' : 'transparent',
          transform: 'translate(-50%, -50%)',
          opacity: hidden ? 0 : 1,
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s, opacity 0.2s, background 0.2s',
          mixBlendMode: 'multiply',
        }}
      />
    </>
  )
}
