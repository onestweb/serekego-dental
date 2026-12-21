"use client";

/* ==================================================================
   HOW A VISIT RUNS (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   Three clock faces, one under the other on phones and side by side on
   desktop. Each mint ring closes a little further than the last as you
   scroll (a third, two thirds, full), so the visit reads as one turn
   of the dial: talk, examine, decide.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const TITLE = "One visit, three parts";
const TEXT = "Serekego Dental is a general dental practice in Room 204 of the Medicyn Forum, 52 Bok Street, Welkom.";
const PARTS = [
  { title: "Talk", text: "Say what brought you in, and mention any medicines or health conditions the dentist should know about." },
  { title: "Examine", text: "The dentist looks at your teeth and gums, and may suggest an X-ray for a closer look." },
  { title: "Decide", text: "Hear the findings, ask about your options and their costs, and choose your next step." },
];

export default function Approach() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<SVGCircleElement>("[data-ring]").forEach((c, i) => {
      gsap.fromTo(c, { attr: { "stroke-dasharray": "0 60" } }, { attr: { "stroke-dasharray": `${20 * (i + 1)} 60` }, ease: "none", scrollTrigger: { trigger: c.closest("li"), start: "top 85%", end: "top 35%", scrub: 0.5 } });
    });
    root.querySelectorAll<SVGLineElement>("[data-hand]").forEach((h, i) => {
      gsap.fromTo(h, { rotate: 0, svgOrigin: "100 100" }, { rotate: 120 * (i + 1), svgOrigin: "100 100", ease: "none", scrollTrigger: { trigger: h.closest("li"), start: "top 85%", end: "top 35%", scrub: 0.5 } });
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} id="approach" aria-labelledby="approach-h" className="py-section">
      <div className="wrap">
        <h2 id="approach-h" data-up className="text-[clamp(2.3rem,5vw,4.6rem)] font-semibold leading-[1] tracking-[-0.04em]">
          {TITLE}
        </h2>
        <p data-up className="mt-5 max-w-lg text-[18px] leading-[1.6] text-muted">{TEXT}</p>
        <ol className="mt-14 grid gap-14 md:grid-cols-3 md:gap-8 lg:gap-14">
          {PARTS.map((p, i) => (
            <li key={p.title}>
              <svg viewBox="0 0 200 200" className="w-[min(60vw,15rem)] md:w-full md:max-w-[17rem]" aria-hidden="true">
                <circle cx="100" cy="100" r="88" fill="none" stroke="var(--surface)" strokeWidth="14" />
                <circle data-ring cx="100" cy="100" r="88" fill="none" stroke="var(--accent)" strokeWidth="14" pathLength={60} strokeDasharray={`${20 * (i + 1)} 60`} transform="rotate(-90 100 100)" />
                <line data-hand x1="100" y1="100" x2="100" y2="38" stroke="var(--brand)" strokeWidth="7" strokeLinecap="round" transform={`rotate(${120 * (i + 1)} 100 100)`} />
                <circle cx="100" cy="100" r="8" fill="var(--foreground)" />
              </svg>
              <h3 className="mt-7 text-[clamp(1.7rem,2.6vw,2.3rem)] font-semibold tracking-[-0.03em]">{p.title}</h3>
              <p className="mt-3 max-w-sm text-[17px] leading-[1.6]">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
