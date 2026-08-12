import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Pins the services section and translates the horizontal track as the
// user scrolls vertically. Returns the ScrollTrigger for cleanup.
export function setupHorizontalScroll({ section, track }) {
  const getDistance = () => track.scrollWidth - section.clientWidth

  const st = ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: () => `+=${getDistance()}`,
    pin: true,
    scrub: 0.6,
    invalidateOnRefresh: true,
    animation: gsap.to(track, {
      x: () => -getDistance(),
      ease: 'none',
    }),
  })

  return st
}
