import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { company, navLinks } from '../data/siteData'

export default function Navbar({ visible }) {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const menuRef = useRef(null)

  useLayoutEffect(() => {
    if (!navRef.current) return
    gsap.to(navRef.current, {
      opacity: visible ? 1 : 0,
      y: visible ? 0 : -12,
      duration: 0.6,
      ease: 'power3.out',
      pointerEvents: visible ? 'auto' : 'none',
    })
  }, [visible])

  useLayoutEffect(() => {
    if (!menuRef.current) return
    if (open) {
      gsap.set(menuRef.current, { display: 'flex' })
      gsap.fromTo(menuRef.current, { yPercent: -100 }, { yPercent: 0, duration: 0.5, ease: 'power4.inOut' })
      gsap.fromTo(
        menuRef.current.querySelectorAll('a'),
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, stagger: 0.06, delay: 0.15, duration: 0.4 }
      )
    } else {
      gsap.to(menuRef.current, {
        yPercent: -100,
        duration: 0.4,
        ease: 'power3.in',
        onComplete: () => gsap.set(menuRef.current, { display: 'none' }),
      })
    }
  }, [open])

  return (
    <>
      <header
        ref={navRef}
        className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 opacity-0"
      >
        <a href="#hero" className="eyebrow text-enotech-charcoal">
          {company.name}
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="eyebrow text-enotech-charcoal relative group"
              data-cursor="service"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-enotech-orange transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          data-cursor="cta"
          className="hidden md:inline-flex eyebrow px-5 py-2.5 border border-enotech-charcoal text-enotech-charcoal hover:bg-enotech-charcoal hover:text-enotech-warm-white transition-colors duration-300"
        >
          Get In Touch
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden eyebrow text-enotech-charcoal border border-enotech-charcoal px-3 py-2"
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? 'CLOSE' : 'MENU'}
        </button>
      </header>

      <div
        ref={menuRef}
        className="fixed inset-0 z-40 bg-enotech-charcoal text-enotech-warm-white flex-col items-start justify-center gap-6 px-8 hidden"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="font-display uppercase text-4xl"
          >
            {link.label}
          </a>
        ))}
        <a href="#contact" onClick={() => setOpen(false)} className="eyebrow text-enotech-orange mt-4">
          Get In Touch →
        </a>
      </div>
    </>
  )
}
