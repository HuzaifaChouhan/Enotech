import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { processSteps } from '../data/siteData'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const lineRef = useRef(null)
  const stepRefs = useRef([])
  const markerRefs = useRef([])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.8, scrollTrigger: { trigger: headingRef.current, start: 'top 85%' } }
      )

      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: 0.6,
          },
        }
      )

      stepRefs.current.filter(Boolean).forEach((el, idx) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 78%' },
          }
        )
        const marker = markerRefs.current[idx]
        if (marker) {
          gsap.fromTo(
            marker,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.4,
              ease: 'back.out(2)',
              scrollTrigger: { trigger: el, start: 'top 78%' },
            }
          )
        }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="process" ref={sectionRef} className="relative bg-enotech-warm-white py-24 md:py-32 px-6 md:px-10">
      <h2 ref={headingRef} className="font-display uppercase text-[11vw] md:text-[5vw] leading-none text-enotech-charcoal mb-16 md:mb-20">
        The Process
      </h2>

      <div className="relative max-w-2xl">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-enotech-charcoal/15">
          <div ref={lineRef} className="w-full h-full bg-enotech-orange" />
        </div>

        <div className="flex flex-col gap-12 md:gap-14">
          {processSteps.map((step, idx) => (
            <div key={step.number} ref={(el) => (stepRefs.current[idx] = el)} className="relative pl-10">
              <div
                ref={(el) => (markerRefs.current[idx] = el)}
                className="absolute left-0 top-1 w-4 h-4 rounded-full bg-enotech-orange border-2 border-enotech-warm-white"
              />
              <div className="flex items-baseline gap-3">
                <span className="font-display text-enotech-orange text-sm">{step.number}</span>
                <h3 className="font-display uppercase text-2xl md:text-3xl text-enotech-charcoal">{step.title}</h3>
              </div>
              <p className="mt-2 text-enotech-charcoal/70 max-w-md">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
