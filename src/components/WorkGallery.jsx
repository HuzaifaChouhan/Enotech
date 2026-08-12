import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { revealOnScroll, parallax } from "../animations/scrollAnimations";
import IndustrialImage from "./IndustrialImage";
import { siteImages } from "../data/images";

const GALLERY = [
  {
    src: siteImages.work1,
    tint: "deep-blue",
    span: "md:col-span-7 md:row-span-2",
    ratio: "aspect-[4/5]",
  },
  {
    src: siteImages.work2,
    tint: "safety-orange",
    span: "md:col-span-5",
    ratio: "aspect-[7/5]",
  },
  {
    src: siteImages.work3,
    tint: "teal",
    span: "md:col-span-5",
    ratio: "aspect-[4/5]",
  },
  {
    src: siteImages.work4,
    tint: "construction-yellow",
    span: "md:col-span-6",
    ratio: "aspect-[7/5]",
  },
  {
    src: siteImages.work5,
    tint: "burgundy",
    span: "md:col-span-6",
    ratio: "aspect-[4/3]",
  },
];

export default function WorkGallery() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const itemsRef = useRef([]);
  const stripRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      revealOnScroll(headingRef.current, { y: 24 });
      itemsRef.current.filter(Boolean).forEach((el, idx) => {
        revealOnScroll(el, { y: 40, delay: (idx % 3) * 0.05 });
        parallax(el.querySelector("img"), { trigger: el, distance: 30 });
      });
      if (stripRef.current) {
        gsap.to(stripRef.current, {
          x: () =>
            -(
              stripRef.current.scrollWidth -
              stripRef.current.parentElement.clientWidth
            ),
          ease: "none",
          scrollTrigger: {
            trigger: stripRef.current.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative bg-enotech-warm-white py-24 md:py-32 px-6 md:px-10"
    >
      <div ref={headingRef} className="mb-14 md:mb-16">
        <div className="eyebrow text-enotech-orange mb-4">The Work / 06</div>
        <h2 className="font-display uppercase text-[11vw] md:text-[5vw] leading-none text-enotech-charcoal">
          Built. Repaired.
          <br />
          Protected.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
        {GALLERY.map((item, idx) => (
          <div
            key={idx}
            ref={(el) => (itemsRef.current[idx] = el)}
            className={`${item.span} ${item.ratio} relative overflow-hidden`}
            data-cursor="image"
          >
            <IndustrialImage
              src={item.src}
              alt="Representative engineering and repair work imagery"
              tint={item.tint}
              className="absolute inset-0"
            />
          </div>
        ))}
      </div>

      <div className="mt-20 overflow-hidden">
        <div className="tech-label text-enotech-charcoal/50 mb-4">
          FIELD REFERENCE / 06.1
        </div>
        <div ref={stripRef} className="flex gap-4 w-max will-change-transform">
          {siteImages.stripA.map((src, idx) => (
            <div
              key={idx}
              className="w-[240px] md:w-[320px] aspect-[4/3] flex-shrink-0 relative overflow-hidden"
            >
              <IndustrialImage
                src={src}
                alt="Representative construction detail imagery"
                tint={idx % 2 === 0 ? "deep-blue" : "charcoal"}
                className="absolute inset-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
