"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   Reviews move like the hand of a clock. The section holds while you
   scroll and each review swings in from the right around a point far
   below the screen, as the last one swings away to the left. The mint
   dial at the bottom keeps count. Entries are samples
   (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const items = gsap.utils.toArray<HTMLElement>("[data-quote]", root);
    const pivot = { transformOrigin: "50% 260%" };
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5 } });
    items.forEach((el, i) => {
      if (i) tl.fromTo(el, { rotate: 48, ...pivot }, { rotate: 0, duration: 0.6, ...pivot }, i - 0.3).fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, i - 0.12);
      if (i < items.length - 1) tl.to(el, { rotate: -48, duration: 0.6, ...pivot }, i + 0.4).to(el, { autoAlpha: 0, duration: 0.3 }, i + 0.45);
    });
    tl.to({}, { duration: 0.4 });
    tl.fromTo(root.querySelector("[data-hand]"), { rotate: -60, svgOrigin: "100 100" }, { rotate: 60, svgOrigin: "100 100", duration: tl.duration() }, 0);
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="bg-header-background text-white motion-safe:h-[320vh]" style={{ background: "var(--header-background)" }}>
      <div className="relative flex flex-col items-center overflow-hidden py-section motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:justify-center motion-safe:pb-40 motion-safe:pt-24">
        <h2 id="reviews-h" className="text-[18px] font-semibold text-[#8fe0bb]">
          What patients say
        </h2>
        <ul className="wrap mt-8 grid w-full gap-16 motion-safe:gap-0">
          {REVIEWS.map((r) => (
            <li key={r.name} data-quote className="mx-auto max-w-5xl text-center motion-safe:[grid-area:1/1] motion-safe:self-center">
              <blockquote className="text-balance f-head text-[clamp(1.8rem,4.6vw,4rem)] leading-[1.12] tracking-[-0.03em]">{r.text}</blockquote>
              <p className="mt-8 text-[18px] font-semibold">{r.name}</p>
              <p className="text-[15px] text-white/80">{r.about}. Sample review</p>
            </li>
          ))}
        </ul>
        <svg viewBox="0 0 200 100" aria-hidden="true" className="absolute bottom-0 left-1/2 w-[min(70vw,19rem)] -translate-x-1/2 motion-reduce:hidden">
          {Array.from({ length: 13 }, (_, k) => (
            <line key={k} x1="100" y1="12" x2="100" y2={k % 6 === 0 ? 26 : 19} stroke="#8fe0bb" strokeWidth="2" strokeLinecap="round" transform={`rotate(${-90 + k * 15} 100 100)`} />
          ))}
          <line data-hand x1="100" y1="100" x2="100" y2="36" stroke="#8fe0bb" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    </section>
  );
}
