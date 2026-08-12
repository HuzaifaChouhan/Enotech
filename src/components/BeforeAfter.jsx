import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { revealOnScroll } from "../animations/scrollAnimations";
import IndustrialImage from "./IndustrialImage";
import { siteImages } from "../data/images";

export default function BeforeAfter() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const wrapRef = useRef(null);
  const [pos, setPos] = useState(50);
  const dragging = useRef(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(headingRef.current, { y: 24 });
      revealOnScroll(wrapRef.current, { y: 24, delay: 0.1 });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const updateFromClientX = useCallback((clientX) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  useLayoutEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      updateFromClientX(x);
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, [updateFromClientX]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-enotech-concrete py-24 md:py-32 px-6 md:px-10"
    >
      <div ref={headingRef} className="mb-10 md:mb-14">
        <div className="eyebrow text-enotech-charcoal mb-4">
          Transformation / 05
        </div>
        <h2 className="font-display uppercase text-[10vw] md:text-[4.5vw] leading-none text-enotech-charcoal">
          Repair Changes
          <br />
          Everything.
        </h2>
        <p className="tech-label text-enotech-charcoal/60 mt-4">
          REPRESENTATIVE ENGINEERING IMAGERY — DRAG TO COMPARE
        </p>
      </div>

      <div
        ref={wrapRef}
        className="relative w-full max-w-5xl mx-auto aspect-[16/10] select-none touch-none cursor-ew-resize overflow-hidden"
        onPointerDown={(e) => {
          dragging.current = true;
          updateFromClientX(e.clientX);
        }}
        onTouchStart={(e) => {
          dragging.current = true;
          updateFromClientX(e.touches[0].clientX);
        }}
        data-cursor="image"
      >
        <div className="absolute inset-0 w-full h-full">
          <IndustrialImage
            src={siteImages.afterRepair}
            alt="Representative repaired-structure imagery"
            tint="teal"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <span className="absolute top-4 right-4 tech-label bg-enotech-charcoal text-enotech-warm-white px-2 py-1 z-10">
            AFTER
          </span>
        </div>

        <div
          className="absolute inset-0 w-full h-full overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <div
            className="absolute inset-0 w-full h-full"
            style={{
              width: wrapRef.current
                ? `${wrapRef.current.offsetWidth}px`
                : "100%",
              minWidth: "100%",
            }}
          >
            <IndustrialImage
              src={siteImages.beforeRepair}
              alt="Representative damaged-structure imagery"
              tint="burgundy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <span className="absolute top-4 left-4 tech-label bg-enotech-charcoal text-enotech-warm-white px-2 py-1 z-10">
            BEFORE
          </span>
        </div>

        <div
          className="absolute top-0 bottom-0 w-px bg-enotech-warm-white z-20"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-enotech-warm-white flex items-center justify-center shadow-lg">
            <span className="text-enotech-charcoal text-xs font-display">
              ↔
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
