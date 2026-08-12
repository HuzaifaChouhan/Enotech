import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BuildingScene from '../scenes/BuildingScene'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const NARRATIVE = ['DAMAGED', 'INSPECTED', 'REPAIRED', 'REINFORCED', 'PROTECTED', 'COMPLETE']

export default function StructuralScene() {
  const sectionRef = useRef(null)
  const labelRef = useRef(null)
  const progressRef = useRef(0)
  const [stageIndex, setStageIndex] = useState(0)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=180%',
        pin: !reduced,
        scrub: 0.5,
        onUpdate: (self) => {
          progressRef.current = self.progress
          const idx = Math.min(NARRATIVE.length - 1, Math.floor(self.progress * NARRATIVE.length))
          setStageIndex(idx)
        },
      })
    }, sectionRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced])

  return (
    <section ref={sectionRef} className="relative h-[100svh] bg-enotech-charcoal overflow-hidden">
      <BuildingScene progressRef={progressRef} className="absolute inset-0" />
      <div className="grid-overlay opacity-10" style={{ filter: 'invert(1)' }} />

      <div className="absolute top-24 left-6 md:left-10 tech-label text-enotech-warm-white">
        Structural System / 04
      </div>

      <div ref={labelRef} className="absolute top-24 right-6 md:right-10 flex flex-col items-end gap-1.5">
        {NARRATIVE.map((label, idx) => (
          <span
            key={label}
            className={`tech-label transition-opacity duration-300 ${
              idx === stageIndex ? 'opacity-100 text-enotech-orange' : 'opacity-30 text-enotech-warm-white'
            }`}
          >
            {label}
          </span>
        ))}
      </div>

      <div className="absolute bottom-16 left-6 md:left-10 right-6 md:right-10">
        <div className="eyebrow text-enotech-orange mb-3">Structural Repair / 04</div>
        <h2 className="font-display uppercase leading-[0.88] text-enotech-warm-white text-[11vw] md:text-[5.5vw]">
          From Damage<br />to Structure
        </h2>
      </div>
    </section>
  )
}
