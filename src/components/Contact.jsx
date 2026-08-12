import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { revealOnScroll } from '../animations/scrollAnimations'
import { company } from '../data/siteData'
import IndustrialImage from './IndustrialImage'
import { siteImages } from '../data/images'
import TechnicalOverlay from './TechnicalOverlay'

export default function Contact() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const [submitted, setSubmitted] = useState(false)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(headingRef.current, { y: 30 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={sectionRef} className="relative bg-enotech-deep-blue text-enotech-warm-white overflow-hidden">
      <IndustrialImage src={siteImages.contact} alt="" tint="charcoal" className="absolute inset-0 opacity-25" />
      <TechnicalOverlay system="10" status="CONTACT / OPEN" className="text-enotech-warm-white" />
      <div className="grid-overlay opacity-10" style={{ filter: 'invert(1)' }} />

      <div className="relative px-6 md:px-10 pt-28 md:pt-36 pb-20">
        <h2 ref={headingRef} className="font-display uppercase leading-[0.88] text-[13vw] md:text-[6.2vw] mb-14">
          Let's Repair<br />What Matters.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <div className="eyebrow text-enotech-yellow mb-4">{company.name}</div>
            <div className="space-y-1 text-lg font-display">
              {company.phones.map((p) => (
                <div key={p}>{p}</div>
              ))}
            </div>
            <div className="mt-3 text-lg font-display">{company.email}</div>
            <div className="mt-6 text-sm text-enotech-warm-white/75 leading-relaxed max-w-xs">
              {company.address.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>
            <div className="mt-6 tech-label text-enotech-warm-white/60 space-y-1">
              <div>GST: {company.gst}</div>
              <div>GEMS: {company.gems}</div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={company.phoneLinks[0]} data-cursor="cta" className="eyebrow px-6 py-3.5 bg-enotech-orange text-enotech-warm-white hover:bg-enotech-charcoal transition-colors duration-300">
                Call Now
              </a>
              <a href={company.emailLink} data-cursor="cta" className="eyebrow px-6 py-3.5 border border-enotech-warm-white hover:bg-enotech-warm-white hover:text-enotech-deep-blue transition-colors duration-300">
                Email Us
              </a>
              <a href={company.mapsLink} target="_blank" rel="noreferrer" data-cursor="cta" className="eyebrow px-6 py-3.5 border border-enotech-warm-white hover:bg-enotech-warm-white hover:text-enotech-deep-blue transition-colors duration-300">
                Get Directions
              </a>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {submitted ? (
              <div className="border border-enotech-warm-white/30 p-8">
                <div className="tech-label text-enotech-yellow mb-2">FORM / SUBMITTED LOCALLY</div>
                <p className="text-lg">
                  Thanks — your message is ready. This form isn't connected to a
                  server yet, so please also reach out directly by phone or
                  email above.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <Field label="Name" name="name" type="text" />
                <Field label="Phone" name="phone" type="tel" />
                <Field label="Email" name="email" type="email" />
                <div>
                  <label htmlFor="message" className="tech-label text-enotech-warm-white/70">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    className="mt-2 w-full bg-transparent border-b border-enotech-warm-white/40 py-2 outline-none focus-visible:border-enotech-orange"
                  />
                </div>
                <button
                  type="submit"
                  data-cursor="cta"
                  className="eyebrow px-6 py-3.5 bg-enotech-yellow text-enotech-charcoal hover:bg-enotech-warm-white transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type }) {
  return (
    <div>
      <label htmlFor={name} className="tech-label text-enotech-warm-white/70">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="mt-2 w-full bg-transparent border-b border-enotech-warm-white/40 py-2 outline-none focus-visible:border-enotech-orange"
      />
    </div>
  )
}
