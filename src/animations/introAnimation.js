import gsap from 'gsap'

export function buildIntroTimeline({
  refs,
  progressRef,
  reduced,
  returning,
  onComplete,
}) {
  const { root, label, systemLine, enotech, engineers, images, sceneWrap, exitCurtain } = refs

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    onComplete,
  })

  tl.set(exitCurtain, { yPercent: 100 })

  // ---------------- Reduced motion: very short fade only ----------------
  if (reduced) {
    tl.set(root, { opacity: 1 })
    tl.to(root, { opacity: 0, duration: 0.35, delay: 0.15 })
    return tl
  }

  // ---------------- Returning visit: short flash ----------------
  if (returning) {
    tl.set([enotech, engineers], { opacity: 1, clipPath: 'inset(0 0% 0 0)' })
    tl.from(label, { opacity: 0, duration: 0.25 })
    tl.from([enotech, engineers], { opacity: 0, y: 14, duration: 0.35, stagger: 0.06 }, 0.05)
    tl.to(root, { opacity: 0, duration: 0.35 }, 0.85)
    return tl
  }

  // ---------------- Full cinematic intro ----------------
  // Stage 1 — technical screen
  tl.set(root, { opacity: 1 })
  tl.from(label, { opacity: 0, y: 8, duration: 0.4 }, 0)
  tl.fromTo(systemLine, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut', transformOrigin: 'left' }, 0.15)

  // Stage 2 — ENOTECH / ENGINEERS reveal
  tl.fromTo(
    enotech,
    { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
    { clipPath: 'inset(0 0% 0 0)', duration: 0.55, ease: 'power4.inOut' },
    0.5
  )
  tl.fromTo(
    engineers,
    { clipPath: 'inset(0 0 0 100%)', opacity: 1 },
    { clipPath: 'inset(0 0 0 0%)', duration: 0.55, ease: 'power4.inOut' },
    1.0
  )

  // Stage 3 — structural assembly (progress 0 -> 1)
  tl.fromTo(
    progressRef,
    { current: 0 },
    { current: 1, duration: 1.3, ease: 'power2.inOut' },
    1.35
  )
  tl.from(sceneWrap, { opacity: 0, duration: 0.5 }, 1.35)

  // Stage 4 — imagery flashes
  if (images && images.length) {
    tl.fromTo(
      images,
      { clipPath: 'inset(0 0 100% 0)', opacity: 1 },
      { clipPath: 'inset(0 0 0% 0)', duration: 0.45, stagger: 0.12, ease: 'power3.out' },
      1.75
    )
    tl.to(images, { opacity: 0, duration: 0.35, stagger: 0.06 }, 2.55)
  }

  // Stage 5 — transition into hero
  tl.to(exitCurtain, { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, 2.75)
  tl.to(root, { opacity: 0, duration: 0.4 }, 3.15)

  return tl
}
