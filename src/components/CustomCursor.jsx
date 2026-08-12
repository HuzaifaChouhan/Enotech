import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useIsMobile } from '../hooks/useMediaQuery'

const SIZES = {
  default: 18,
  cta: 56,
  service: 40,
  image: 34,
  scene: 30,
}

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const mobile = useIsMobile()

  useEffect(() => {
    if (mobile || !cursorRef.current) return

    const el = cursorRef.current
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const quickX = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    const quickY = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      quickX(pos.x)
      quickY(pos.y)
    }

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor]')
      const type = target?.dataset.cursor || 'default'
      const size = SIZES[type] || SIZES.default
      gsap.to(el, {
        width: size,
        height: size,
        duration: 0.3,
        ease: 'power3.out',
        backgroundColor: type === 'cta' ? 'rgba(242,106,33,0.9)' : 'transparent',
      })
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerover', onOver)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [mobile])

  if (mobile) return null

  return <div ref={cursorRef} className="custom-cursor" />
}
