import { useEffect, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { buildIntroTimeline } from '../animations/introAnimation'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { siteImages } from '../data/images'
import BuildingScene from '../scenes/BuildingScene'

const INTRO_IMAGES = [siteImages.introA, siteImages.introB, siteImages.introC, siteImages.introD]

export default function Intro({ onComplete }) {
  const rootRef = useRef(null)
  const labelRef = useRef(null)
  const systemLineRef = useRef(null)
  const enotechRef = useRef(null)
  const engineersRef = useRef(null)
  const sceneWrapRef = useRef(null)
  const exitCurtainRef = useRef(null)
  const imageRefs = useRef([])
  const progressRef = useRef(0)

  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const returning = typeof window !== 'undefined' && sessionStorage.getItem('enotech-visited') === '1'

    const ctx = gsap.context(() => {
      const tl = buildIntroTimeline({
        refs: {
          root: rootRef.current,
          label: labelRef.current,
          systemLine: systemLineRef.current,
          enotech: enotechRef.current,
          engineers: engineersRef.current,
          images: imageRefs.current.filter(Boolean),
          sceneWrap: sceneWrapRef.current,
          exitCurtain: exitCurtainRef.current,
        },
        progressRef,
        reduced,
        returning,
        onComplete: () => {
          sessionStorage.setItem('enotech-visited', '1')
          onComplete?.()
        },
      })
      return () => tl.kill()
    }, rootRef)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] bg-enotech-charcoal text-enotech-warm-white overflow-hidden"
      style={{ opacity: 0 }}
      aria-hidden="true"
    >
      <div className="grid-overlay opacity-20" />

      <div className="relative h-full w-full flex flex-col items-center justify-center px-6">
        <div ref={labelRef} className="absolute top-8 left-6 md:left-10 tech-label text-enotech-warm-white">
          ENOTECH ENGINEERS<br />BUILDING REPAIR
        </div>
        <div className="absolute top-8 right-6 md:right-10 tech-label text-enotech-warm-white text-right">
          SYSTEM / 01<br />STRUCTURAL INITIALIZATION
        </div>

        <div className="absolute top-20 left-6 right-6 md:left-10 md:right-10 h-px bg-white/15">
          <div ref={systemLineRef} className="h-full bg-enotech-orange origin-left" style={{ transform: 'scaleX(0)' }} />
        </div>

        <div className="font-display uppercase leading-[0.85] text-center select-none">
          <div ref={enotechRef} className="text-[16vw] md:text-[9vw] font-semibold" style={{ clipPath: 'inset(0 100% 0 0)' }}>
            ENOTECH
          </div>
          <div ref={engineersRef} className="text-[16vw] md:text-[9vw] font-semibold text-enotech-orange" style={{ clipPath: 'inset(0 0 0 100%)' }}>
            ENGINEERS
          </div>
        </div>

        {!reduced && (
          <div ref={sceneWrapRef} className="absolute inset-0 flex items-end justify-center pb-4 md:pb-10 pointer-events-none">
            <BuildingScene progressRef={progressRef} className="h-[46%] w-full" />
          </div>
        )}

        {!reduced && (
          <div className="absolute inset-x-6 md:inset-x-10 bottom-8 flex gap-2 md:gap-3 h-[16vh] md:h-[20vh]">
            {INTRO_IMAGES.map((src, idx) => (
              <div
                key={idx}
                ref={(el) => (imageRefs.current[idx] = el)}
                className="img-industrial-wrap flex-1 rounded-[1px]"
                style={{ '--tint': '#173F8A', clipPath: 'inset(0 0 100% 0)', opacity: 1 }}
              >
                <img src={src} alt="" className="img-industrial" />
              </div>
            ))}
          </div>
        )}
      </div>

      <div ref={exitCurtainRef} className="absolute inset-0 bg-enotech-warm-white" />
    </div>
  )
}
