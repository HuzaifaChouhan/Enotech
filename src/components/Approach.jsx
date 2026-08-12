import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { revealOnScroll } from '../animations/scrollAnimations'
import { approachPrinciples } from '../data/siteData'

export default function Approach() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const itemsRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(headingRef.current, { y: 24 })
      revealOnScroll(itemsRef.current.children, { y: 30, stagger: 0.08 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-enotech-charcoal text-enotech-warm-white py-24 md:py-32 px-6 md:px-10">
      <div className="grid-overlay opacity-10" style={{ filter: 'invert(1)' }} />
      <div className="eyebrow text-enotech-orange mb-4">Approach / 07</div>
      <h2 ref={headingRef} className="font-display uppercase text-[10vw] md:text-[4.2vw] leading-[0.9] mb-16 max-w-4xl">
        Structural care, applied with precision.
      </h2>

      <div ref={itemsRef} className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12">
        {approachPrinciples.map((p, idx) => (
          <div key={p.title} className="border-t border-white/15 pt-5">
            <span className="tech-label text-enotech-orange">0{idx + 1}</span>
            <h3 className="font-display uppercase text-xl mt-2 mb-2">{p.title}</h3>
            <p className="text-sm text-enotech-warm-white/70 max-w-[32ch]">{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
