"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  after the hero, id="practice" (nav: About the practice)

   The comparison shift, drawn as time. Under the heading two bars run
   across the page as you scroll: a long, pale one for a walk-in queue
   that keeps going, and a short blue-and-green one for your booked
   half hour, which fills and stops. No cards: the difference is the
   picture. A photo opens beside the text below, and two paragraphs
   say what the practice is and how it works.
   Client references: Lazman Studio "Why choose us: The Comparison
   Shift", kopp "Scroll animations".

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, SplitWords, useGsap, revealWords } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "A dental practice that runs on time";
const BARS = [
  { label: "A walk-in queue", note: "hours, and counting", width: "100%", kind: "queue" },
  { label: "Your booked time at Serekego", note: "30 minutes, kept", width: "16%", kind: "booked" },
] as const;
const PARAS = [
  `${SITE.name} is a general dental practice in the Medicyn Forum on Bok Street, in the middle of Welkom. Families, students and people working in town come to us for check-ups, fillings, extractions and everything in between.`,
  "Every patient gets their own time. You choose it, we hold it, and the dentist sees you when you arrive, with time to explain what we find and what it costs before anything is done.",
];
const PHOTO = { src: "/photos/microscope-treatment.jpg", alt: "A dentist examining a patient's teeth through a dental microscope", pos: "50% 30%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.timeline({ scrollTrigger: { trigger: root, start: "top 75%", once: true } }).add(revealWords(root.querySelectorAll("[data-word]")));
    const bars = root.querySelector("[data-bars]");
    const tl = gsap.timeline({ scrollTrigger: { trigger: bars, start: "top 80%", end: "bottom 40%", scrub: 0.6 } });
    tl.fromTo("[data-fill='queue']", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, 0)
      .fromTo("[data-fill='booked']", { scaleX: 0 }, { scaleX: 1, ease: "power2.out", duration: 0.25 }, 0.05)
      .fromTo("[data-note='booked']", { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: 0.15 }, 0.3)
      .fromTo("[data-note='queue']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 0.8);
    gsap.fromTo(root.querySelector("[data-pic]"), { clipPath: "inset(0% 0% 100% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: root.querySelector("[data-pic]"), start: "top 90%", end: "top 40%", scrub: 0.6 } });
    gsap.fromTo(root.querySelector("[data-pic] img"), { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-pic]"), start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-copy]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="overflow-hidden py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <h2 id="practice-h" className="max-w-[16ch] text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.04em]">
          <SplitWords>{TITLE}</SplitWords>
        </h2>

        {/* The two bars of time */}
        <div data-bars className="mt-[clamp(3rem,6vw,5rem)] grid gap-[clamp(2rem,4vw,3rem)]">
          {BARS.map((b) => (
            <div key={b.kind}>
              <p className={`text-[clamp(1.1rem,1.6vw,1.35rem)] font-semibold ${b.kind === "queue" ? "text-muted" : "text-brand"}`}>{b.label}</p>
              <div className="relative mt-3 flex items-center gap-4">
                <span className="relative block h-[clamp(2.75rem,5vw,4.5rem)] overflow-hidden rounded-full" style={{ width: b.width, minWidth: b.kind === "booked" ? "7.5rem" : undefined }}>
                  <span
                    data-fill={b.kind}
                    className={`absolute inset-0 origin-left rounded-full ${b.kind === "queue" ? "bg-[repeating-linear-gradient(90deg,#dbe3ee_0_14px,#e8edf4_14px_28px)]" : "bg-brand"}`} /* taste-skill-ignore: hard stripes for a ticking queue, not a colour fade */
                  />
                  {b.kind === "booked" && <span className="absolute inset-y-0 right-0 w-1/4 rounded-r-full bg-accent" aria-hidden="true" />}
                </span>
                <span data-note={b.kind} className={`f-head whitespace-nowrap text-[clamp(1.1rem,2vw,1.6rem)] font-semibold tracking-[-0.02em] ${b.kind === "queue" ? "absolute right-5 text-muted" : "text-brand"}`}>
                  {b.note}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div data-copy className="mt-[clamp(4rem,8vw,7rem)] grid items-end gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div data-pic className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" style={{ objectPosition: PHOTO.pos }} />
          </div>
          <div className="lg:pb-6">
            {PARAS.map((p) => (
              <p data-up key={p.slice(0, 20)} className="mt-6 max-w-xl text-[clamp(1.1rem,1.4vw,1.3rem)] leading-[1.6] first:mt-0">
                {p}
              </p>
            ))}
            <div data-up className="mt-10 flex flex-wrap gap-3">
              <Button href="/treatments">See our treatments</Button>
              <Button href="/#visit" variant="ghost">
                Find us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
