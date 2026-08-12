import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Fade + rise reveal for an element or list of elements as it enters the
// viewport. Returns the ScrollTrigger instance (or array) for cleanup.
export function revealOnScroll(target, { y = 40, stagger = 0.08, delay = 0, start = 'top 82%' } = {}) {
  return gsap.fromTo(
    target,
    { opacity: 0, y },
    {
      opacity: 1,
      y: 0,
      duration: 0.9,
      delay,
      ease: 'power3.out',
      stagger,
      scrollTrigger: {
        trigger: target,
        start,
        toggleActions: 'play none none reverse',
      },
    }
  )
}

// Draws an SVG line (stroke-dashoffset) as the trigger enters view.
export function drawLineOnScroll(target, { start = 'top 75%', end = 'bottom 60%', scrub = true } = {}) {
  return gsap.to(target, {
    strokeDashoffset: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: target,
      start,
      end,
      scrub,
    },
  })
}

// Simple parallax on the y axis tied to scroll progress of a container.
export function parallax(target, { trigger, distance = 80, start = 'top bottom', end = 'bottom top' } = {}) {
  return gsap.fromTo(
    target,
    { y: -distance / 2 },
    {
      y: distance / 2,
      ease: 'none',
      scrollTrigger: {
        trigger: trigger || target,
        start,
        end,
        scrub: true,
      },
    }
  )
}
