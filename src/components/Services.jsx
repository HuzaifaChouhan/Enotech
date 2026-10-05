import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "../data/services";
import ServiceItem from "./ServiceItem";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { setupHorizontalScroll } from "../animations/serviceAnimations";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;

    let st;
    const ctx = gsap.context(() => {
      st = setupHorizontalScroll({
        section: sectionRef.current,
        track: trackRef.current,
      });
    }, sectionRef);

    return () => {
      st?.kill();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-enotech-warm-white overflow-hidden"
    >
      <div className="pt-20 md:pt-24 px-6 md:px-10">
        <div className="eyebrow text-enotech-orange mb-4">Services / 03</div>
        <h2 className="font-display uppercase text-[11vw] md:text-[5vw] leading-none text-enotech-charcoal">
          Engineering
          <br className="md:hidden" /> the Repair
        </h2>
      </div>

      <div
        ref={trackRef}
        className={
          reduced
            ? "mt-10 flex gap-0 overflow-x-auto no-scrollbar snap-x snap-mandatory px-6 pb-10"
            : "mt-14 flex gap-0 will-change-transform pl-6 md:pl-10"
        }
      >
        {services.map((service) => (
          <div className={reduced ? "snap-start" : ""} key={service.number}>
            <ServiceItem service={service} />
          </div>
        ))}
        <div className="shrink-0 w-[10vw]" />
      </div>
    </section>
  );
}
