import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { revealOnScroll } from '../animations/scrollAnimations'
import { company, careerRoles } from '../data/siteData'

const APPLY_LINK = `mailto:${company.email}?subject=${encodeURIComponent(
  'Job Application - ENOTECH ENGINEERS'
)}&body=${encodeURIComponent('Name:\nRole applying for:\nExperience:\nContact number:\n')}`

export default function Careers() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const listRef = useRef(null)
  const ctaRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(headingRef.current, { y: 24 })
      revealOnScroll(listRef.current.children, { y: 24, stagger: 0.06, delay: 0.05 })
      revealOnScroll(ctaRef.current, { y: 16, delay: 0.1 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="careers" ref={sectionRef} className="relative bg-enotech-concrete py-24 md:py-32 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
        <div className="md:col-span-6">
          <div className="eyebrow text-enotech-charcoal mb-4">Careers / 08</div>
          <h2 ref={headingRef} className="font-display uppercase text-[10vw] md:text-[4.4vw] leading-[0.9] text-enotech-charcoal">
            Join the<br />Repair Crew.
          </h2>
          <p className="mt-6 max-w-md text-base md:text-lg text-enotech-charcoal/80 leading-relaxed">
            ENOTECH ENGINEERS is always open to hearing from skilled tradespeople
            and engineers interested in building repair work. If your experience
            matches the work we do, send us your details and we'll get in touch.
          </p>

          <div ref={ctaRef} className="mt-8 flex flex-wrap gap-3">
            <a
              href={APPLY_LINK}
              data-cursor="cta"
              className="eyebrow px-6 py-3.5 bg-enotech-charcoal text-enotech-warm-white hover:bg-enotech-orange transition-colors duration-300"
            >
              Send Your Resume
            </a>
            <a
              href={company.phoneLinks[0]}
              data-cursor="service"
              className="eyebrow px-6 py-3.5 border border-enotech-charcoal text-enotech-charcoal hover:bg-enotech-charcoal hover:text-enotech-warm-white transition-colors duration-300"
            >
              Call to Enquire
            </a>
          </div>
        </div>

        <div className="md:col-span-6">
          <div className="tech-label text-enotech-charcoal/60 mb-4">Areas We Hire For</div>
          <div ref={listRef} className="flex flex-col divide-y divide-enotech-charcoal/15 border-t border-enotech-charcoal/15">
            {careerRoles.map((role, idx) => (
              <div key={role.title} className="flex items-start gap-4 py-5">
                <span className="font-display text-sm text-enotech-orange pt-0.5">0{idx + 1}</span>
                <div>
                  <h3 className="font-display uppercase text-lg text-enotech-charcoal">{role.title}</h3>
                  <p className="mt-1 text-sm text-enotech-charcoal/70 max-w-md">{role.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
