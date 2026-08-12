import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { company, heroKeywords } from '../data/siteData'
import { setupHeroScroll } from '../animations/heroAnimation'
import { useReducedMotion } from '../hooks/useReducedMotion'
import BuildingScene from '../scenes/BuildingScene'

export default function Hero({ ready }) {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const sublabelRef = useRef(null)
  const keywordRefs = useRef([])
  const progressRef = useRef(0.3)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      setupHeroScroll({
        section: sectionRef.current,
        heading: headingRef.current,
        keywords: keywordRefs.current.filter(Boolean),
        sublabel: sublabelRef.current,
      })

      // Settle the structure into a mostly-assembled resting pose once the
      // intro hands off, then let it idle gently rather than sitting at a
      // scattered, chaotic start state.
      gsap.fromTo(
        progressRef,
        { current: 0.3 },
        { current: 0.82, duration: 1.8, ease: 'power2.out', delay: ready ? 0.1 : 3.2 }
      )

      if (!reduced) {
        gsap.fromTo(
          headingRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', delay: ready ? 0 : 3.1 }
        )
        gsap.fromTo(
          keywordRefs.current.filter(Boolean),
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.04, ease: 'power3.out', delay: ready ? 0.3 : 3.4 }
        )
      } else {
        gsap.set(headingRef.current, { opacity: 1, y: 0 })
        gsap.set(keywordRefs.current.filter(Boolean), { opacity: 1, y: 0 })
      }
    }, sectionRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden bg-enotech-warm-white"
    >
      <BuildingScene progressRef={progressRef} className="absolute inset-0" />
      <div className="grid-overlay opacity-30" />

      <div className="absolute top-24 left-6 md:left-10 tech-label text-enotech-charcoal">
        {company.tagline}
      </div>
      <div className="absolute top-24 right-6 md:right-10 tech-label text-enotech-charcoal text-right">
        LOAD / STABLE
      </div>

      <div className="relative px-6 md:px-10 pb-16 md:pb-24 pt-40">
        <div ref={headingRef} className="font-display uppercase leading-[0.85] text-enotech-charcoal">
          <div className="text-[15vw] md:text-[8.2vw] font-semibold">ENOTECH</div>
          <div className="text-[15vw] md:text-[8.2vw] font-semibold text-enotech-orange">ENGINEERS</div>
        </div>

        <div ref={sublabelRef} className="mt-6 max-w-md">
          <p className="text-base md:text-lg text-enotech-charcoal/80">{company.statement}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#contact"
              data-cursor="cta"
              className="eyebrow px-6 py-3.5 bg-enotech-orange text-enotech-warm-white hover:bg-enotech-charcoal transition-colors duration-300"
            >
              Discuss Your Project
            </a>
            <a
              href="#services"
              data-cursor="service"
              className="eyebrow px-6 py-3.5 border border-enotech-charcoal text-enotech-charcoal hover:bg-enotech-charcoal hover:text-enotech-warm-white transition-colors duration-300"
            >
              Explore Services
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-5 gap-y-2 max-w-xl">
          {heroKeywords.map((kw, idx) => (
            <span
              key={kw}
              ref={(el) => (keywordRefs.current[idx] = el)}
              className="tech-label text-enotech-charcoal"
            >
              {kw}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
