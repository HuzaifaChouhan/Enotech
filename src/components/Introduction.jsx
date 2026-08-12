import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { revealOnScroll } from '../animations/scrollAnimations'
import IndustrialImage from './IndustrialImage'
import { siteImages } from '../data/images'

export default function Introduction() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(headingRef.current.children, { y: 30, stagger: 0.06 })
      revealOnScroll(textRef.current, { y: 20, delay: 0.1 })
      revealOnScroll(imageRef.current, { y: 20, delay: 0.05 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-enotech-warm-white py-24 md:py-36 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-start">
        <div className="md:col-span-7">
          <div className="eyebrow text-enotech-orange mb-6">Introduction / 02</div>
          <h2 ref={headingRef} className="font-display uppercase leading-[0.9] text-enotech-charcoal text-[10vw] md:text-[4.2vw]">
            <div className="overflow-hidden">REPAIR THE</div>
            <div className="overflow-hidden">STRUCTURE.</div>
            <div className="overflow-hidden text-enotech-deep-blue">PROTECT WHAT</div>
            <div className="overflow-hidden text-enotech-deep-blue">MATTERS.</div>
          </h2>

          <p ref={textRef} className="mt-8 max-w-xl text-base md:text-lg text-enotech-charcoal/80 leading-relaxed">
            ENOTECH ENGINEERS specializes in building repair and related structural
            protection work, including waterproofing, leakage treatment, polymer
            work, micro concrete, jacketing, RCC repair, grouting and
            fabrication-related work.
          </p>
        </div>

        <div ref={imageRef} className="md:col-span-5">
          <IndustrialImage
            src={siteImages.introduction}
            alt="Representative structural engineering and repair imagery"
            tint="deep-blue"
            className="aspect-[4/5] w-full"
          />
          <div className="tech-label text-enotech-charcoal/60 mt-3">
            REPRESENTATIVE ENGINEERING IMAGERY
          </div>
        </div>
      </div>
    </section>
  )
}
