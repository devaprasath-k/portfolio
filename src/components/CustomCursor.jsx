import { useEffect, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    let ringX = 0,
      ringY = 0,
      targetX = 0,
      targetY = 0

    function onMove(e) {
      targetX = e.clientX
      targetY = e.clientY
      dot.style.transform = `translate(${targetX}px, ${targetY}px)`
    }

    function animateRing() {
      ringX += (targetX - ringX) * 0.15
      ringY += (targetY - ringY) * 0.15
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      requestAnimationFrame(animateRing)
    }

    window.addEventListener('mousemove', onMove)
    const raf = requestAnimationFrame(animateRing)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dotRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  )
}
