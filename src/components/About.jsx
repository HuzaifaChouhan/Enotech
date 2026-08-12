import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { revealOnScroll, parallax } from '../animations/scrollAnimations'
import IndustrialImage from './IndustrialImage'
import { siteImages } from '../data/images'

export default function About() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const imageRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(textRef.current, { y: 24 })
      revealOnScroll(imageRef.current, { y: 24, delay: 0.05 })
      parallax(imageRef.current.querySelector('img'), { trigger: imageRef.current, distance: 40 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative bg-enotech-warm-white py-24 md:py-32 px-6 md:px-10">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">
        <div ref={imageRef} className="md:col-span-5 md:order-2 overflow-hidden">
          <IndustrialImage src={siteImages.about} alt="Representative architectural and construction imagery" tint="deep-blue" className="aspect-[4/5] w-full" />
        </div>

        <div ref={textRef} className="md:col-span-6 md:order-1">
          <div className="eyebrow text-enotech-orange mb-4">About / 09</div>
          <h2 className="font-display uppercase text-[9vw] md:text-[3.6vw] leading-[0.95] text-enotech-charcoal mb-6">
            Building repair, engineered.
          </h2>
          <p className="text-base md:text-lg text-enotech-charcoal/80 leading-relaxed max-w-lg">
            ENOTECH ENGINEERS provides building repair services across water
            proofing, leakage treatment, polymer work, micro concrete,
            jacketing, R.C.C. column and beam repair, nozzle grouting, glass,
            FRV waterproofing and Adoix waterproofing with fabrication.
          </p>
        </div>
      </div>
    </section>
  )
}
