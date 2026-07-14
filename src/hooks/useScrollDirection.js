import { useEffect, useRef, useState } from 'react'

export default function useScrollDirection() {
  const [direction, setDirection] = useState('up')
  const [scrolled, setScrolled] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    lastY.current = window.scrollY
    let ticking = false

    function update() {
      const currentY = window.scrollY
      setScrolled(currentY > 40)
      if (Math.abs(currentY - lastY.current) > 6) {
        setDirection(currentY > lastY.current && currentY > 120 ? 'down' : 'up')
        lastY.current = currentY
      }
      ticking = false
    }

    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return { direction, scrolled }
}
