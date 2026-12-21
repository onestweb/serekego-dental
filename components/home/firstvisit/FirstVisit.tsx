"use client";

/* ==================================================================
   05 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   A deck of step cards (after Framer "Photo & Card Stack"). The four
   steps of a first visit are wide cards in a pile, each turned a
   little, photo on one side, the step on the other. "Next" (or a
   swipe, or the arrow keys, or a tap on the card) slides the top card
   off to the side and tucks it under the pile; the clock beside the
   deck ticks on a quarter turn for each step. "Back" brings the last
   one back on top. On phones the card stacks the photo above the
   words. Reduced motion: the cards change without sliding.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit";
const TEXT = "What happens from the moment you book to the moment you leave.";
const PHOTOS = [
  { src: "/photos/room-smile.webp", alt: "A dentist taking a photo of a smiling patient's teeth", pos: "50% 35%" },
  { src: "/photos/chair-check.webp", alt: "A patient settled in the chair before treatment", pos: "50% 50%" },
  { src: "/photos/room-wide.webp", alt: "A dentist examining a patient's teeth", pos: "50% 30%" },
  { src: "/photos/xray-desk.webp", alt: "A patient listening as her treatment is explained", pos: "40% 40%" },
];
const TURNS = [-2, 3, -4, 2];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);
  const [at, setAt] = useState(0);
  const busy = useRef(false);
  const touch = useRef(0);
  const n = VISIT_STEPS.length;

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-deck] > li"), { y: 90, rotate: 0, autoAlpha: 0, duration: 1.2, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  const go = (d: 1 | -1) => {
    if (busy.current) return;
    const nextAt = (at + d + n) % n;
    const top = ref.current?.querySelector<HTMLElement>(`[data-card="${d === 1 ? at : nextAt}"]`);
    if (!top || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setAt(nextAt); return; }
    busy.current = true;
    if (d === 1) {
      gsap.timeline({ onComplete: () => { busy.current = false; } })
        .to(top, { xPercent: -110, rotate: -10, duration: 0.45, ease: "power2.in" })
        .add(() => setAt(nextAt))
        .to(top, { xPercent: 0, rotate: TURNS[at], duration: 0.6, ease: "power3.out" });
    } else {
      gsap.timeline({ onComplete: () => { busy.current = false; } })
        .to(top, { xPercent: -110, rotate: -10, duration: 0.4, ease: "power2.out" })
        .add(() => setAt(nextAt))
        .to(top, { xPercent: 0, rotate: TURNS[nextAt], duration: 0.55, ease: "power3.out" });
    }
  };

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="overflow-x-clip bg-surface py-section">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 id="visit-h" data-up className="text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.04em]">{TITLE}</h2>
            <p data-up className="mt-4 max-w-md text-[18px] text-muted">{TEXT}</p>
          </div>
          {/* the clock ticks a quarter turn per step */}
          <div data-up aria-hidden className="relative size-20 rounded-full bg-white">
            <span /* taste-skill-ignore: a clock wedge, not a gradient fill */ className="absolute inset-[18%] rounded-full" style={{ background: `conic-gradient(var(--accent) ${((at + 1) / n) * 360}deg, transparent 0)`, transition: "background 600ms" }} />
            <span className="absolute left-1/2 top-1/2 h-[38%] w-1 origin-[50%_0] -translate-x-1/2 rounded-full bg-foreground transition-transform duration-700 ease-site" style={{ transform: `translateX(-50%) rotate(${180 + ((at + 1) / n) * 360}deg)` }} />
          </div>
        </div>

        <ol
          data-deck
          tabIndex={0}
          aria-label="First visit steps, use the arrow keys"
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 40) go(d < 0 ? 1 : -1); }}
          className="relative mx-auto mt-14 h-[36rem] max-w-4xl outline-none focus-visible:ring-2 focus-visible:ring-brand sm:h-[26rem]"
        >
          {VISIT_STEPS.map((s, i) => {
            const depth = (i - at + n) % n;
            return (
              <li key={s.title} data-card={i} aria-hidden={depth !== 0} className="absolute inset-0 grid overflow-hidden rounded-card bg-white sm:grid-cols-[0.9fr_1.1fr]" style={{ zIndex: n - depth, transform: `rotate(${TURNS[i]}deg) translateY(${depth * 10}px) scale(${1 - depth * 0.03})` }}>
                <div className="relative min-h-[14rem]">
                  <Image src={PHOTOS[i].src} alt={PHOTOS[i].alt} fill sizes="(min-width:640px) 40vw, 100vw" className="object-cover" style={{ objectPosition: PHOTOS[i].pos }} />
                </div>
                <button type="button" tabIndex={-1} onClick={() => go(1)} className="flex flex-col justify-between p-7 text-left sm:p-10">
                  <span className="text-[15px] font-semibold text-brand">Step {i + 1} of {n}</span>
                  <span>
                    <span className="block text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.02] tracking-[-0.03em]">{s.title}</span>
                    <span className="mt-4 block text-[18px] leading-[1.6] text-muted">{s.text}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous step" className="grid size-12 place-items-center rounded-full bg-white text-[20px]">←</button>
          <button type="button" onClick={() => go(1)} aria-label="Next step" className="grid size-12 place-items-center rounded-full bg-foreground text-[20px] text-white">→</button>
          <span className="w-4" />
          <Button href="/book">Contact the practice</Button>
        </div>
      </div>
    </section>
  );
}
