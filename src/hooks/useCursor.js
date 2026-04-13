import { useEffect, useRef, useState } from 'react'

export default function useCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden]     = useState(false)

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
      ringX += (dotX - ringX) * 0.14
      ringY += (dotY - ringY) * 0.14
      if (ringRef.current) {
        ringRef.current.style.left = ringX + 'px'
        ringRef.current.style.top  = ringY + 'px'
      }
      animId = requestAnimationFrame(animate)
    }
    animate()

    const hoverSel = 'a, button, .tool-card, .stack-card, .about-card'
    const onOver  = (e) => { if (e.target.closest(hoverSel)) setHovering(true) }
    const onOut   = (e) => { if (e.target.closest(hoverSel)) setHovering(false) }
    const onLeave = () => setHidden(true)
    const onEnter = () => setHidden(false)

    document.addEventListener('mousemove',  onMove)
    document.addEventListener('mouseover',  onOver)
    document.addEventListener('mouseout',   onOut)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      cancelAnimationFrame(animId)
      document.removeEventListener('mousemove',  onMove)
      document.removeEventListener('mouseover',  onOver)
      document.removeEventListener('mouseout',   onOut)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return { dotRef, ringRef, hovering, hidden }
}