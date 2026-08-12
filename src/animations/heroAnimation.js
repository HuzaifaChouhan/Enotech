import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Wires the hero section's scroll-scrubbed parallax: heading rises and
// fades, keywords drift outward, technical labels shift.
export function setupHeroScroll({ section, heading, keywords, sublabel, progressRef }) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom top',
      scrub: 0.4,
      onUpdate: (self) => {
        if (progressRef) progressRef.current = self.progress
      },
    },
  })

  tl.to(heading, { yPercent: -22, opacity: 0.25, ease: 'none' }, 0)
  if (sublabel) tl.to(sublabel, { yPercent: -10, opacity: 0, ease: 'none' }, 0)
  if (keywords && keywords.length) {
    tl.to(keywords, { yPercent: -14, opacity: 0, stagger: 0.02, ease: 'none' }, 0)
  }

  return tl
}
