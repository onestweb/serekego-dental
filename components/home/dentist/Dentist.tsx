"use client";

/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   The dentist on the clock face. Behind everything the name runs as
   one huge pale word that slides sideways as you scroll. The portrait
   stands in an arch (a clock face cut in half) and opens from a
   circle in its middle; a mint ring round it fills like the booked
   half hour, and a round badge with the title spins as the page
   moves. Beside it, "Dr" small over the name in two large lines, the
   bio, the areas of practice as chips that drop in one by one, and a
   button to book. The same scroll motion runs on every screen size;
   on phones the portrait sits above the words.
   Reduced motion: everything is shown in place, nothing moves.

   TO CONFIRM: full name, qualifications, areas of practice, and the
   portrait. The photo is a Pexels stand-in (free licence), NOT the
   dentist: swap it for the practice's own portrait before launch.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const PORTRAIT = { src: "/photos/dentist-standin.webp", alt: `${SITE.dentist.name}, smiling in a white coat`, pos: "50% 25%" }; // CONFIRM: stand-in photo
const BIO = [
  "Dr Serekego looks after patients of every age at the Medicyn Forum, from children's first check-ups to fillings, extractions and dentures.", // CONFIRM
  "Patients are seen at their booked time, with room in every appointment to ask questions.",
];
const FOCUS = ["General dentistry", "Family and children's care", "Extractions", "Fillings"]; // CONFIRM
const BADGE = `${SITE.dentist.title} · ${SITE.name} · `;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);
  const [first, ...rest] = SITE.dentist.name.split(" ");

  useGsap(ref, (root) => {
    const q = (s: string) => root.querySelector(s);
    const across = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };
    // the name behind slides sideways the whole way through
    gsap.fromTo(q("[data-giant]"), { xPercent: 8 }, { xPercent: -28, ease: "none", scrollTrigger: across });
    // the portrait opens from a circle, then drifts in its arch
    gsap.fromTo(q("[data-pic]"), { clipPath: "circle(12% at 50% 55%)" }, { clipPath: "circle(100% at 50% 55%)", ease: "power2.inOut", scrollTrigger: { trigger: q("[data-frame]"), start: "top 90%", end: "top 30%", scrub: 0.6 } });
    gsap.fromTo(q("[data-pic] img"), { scale: 1.3, yPercent: -6 }, { scale: 1.08, yPercent: 6, ease: "none", scrollTrigger: across });
    // the mint ring fills like a booked half hour; the badge turns with the scroll
    gsap.fromTo(q("[data-ring]"), { strokeDashoffset: 100 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: q("[data-frame]"), start: "top 80%", end: "bottom 50%", scrub: 0.6 } });
    gsap.fromTo(q("[data-badge]"), { rotate: -90 }, { rotate: 270, ease: "none", scrollTrigger: across });
    // the words
    const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-words]"), start: "top 75%", once: true } });
    tl.from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.1 })
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out" }, 0.3)
      .from(root.querySelectorAll("[data-chip]"), { autoAlpha: 0, y: -28, rotate: () => gsap.utils.random(-12, 12), duration: 0.9, ease: "back.out(2)", stagger: 0.09 }, 0.7);
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="relative isolate overflow-hidden bg-surface py-section">
      {/* the name, huge and pale, behind everything */}
      <p data-giant aria-hidden="true" className="f-head pointer-events-none absolute left-0 top-1/2 -z-10 -translate-y-1/2 whitespace-nowrap text-[clamp(9rem,30vw,28rem)] font-semibold leading-none tracking-[-0.06em] text-white">
        {rest.join(" ")} {rest.join(" ")}
      </p>

      <div className="wrap grid items-center gap-[clamp(2.5rem,6vw,6rem)] lg:grid-cols-[0.9fr_1.1fr]">
        {/* Portrait in an arch, with the ring and the spinning badge */}
        <div data-frame className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div data-pic className="relative aspect-[4/5] overflow-hidden rounded-b-[28px] rounded-t-full bg-header-background">
            <Image src={PORTRAIT.src} alt={PORTRAIT.alt} fill sizes="(min-width:1024px) 40vw, 26rem" className="object-cover" style={{ objectPosition: PORTRAIT.pos }} />
          </div>
          {/* mint ring round the top of the arch */}
          <svg aria-hidden="true" viewBox="0 0 100 50" className="pointer-events-none absolute -inset-x-[4%] -top-[4%] w-[108%] overflow-visible">
            <path data-ring d="M2 50 A48 48 0 0 1 98 50" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" pathLength={100} strokeDasharray="100" />
          </svg>
          {/* round badge */}
          <div className="absolute -bottom-[clamp(1.5rem,4vw,2.5rem)] -right-[clamp(0.5rem,3vw,2.5rem)] size-[clamp(7rem,14vw,9.5rem)] rounded-full bg-brand text-white">
            <svg data-badge viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden="true">
              <defs>
                <path id="dentist-badge-path" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
              </defs>
              <text className="f-head fill-white text-[9.6px] font-semibold uppercase tracking-[0.12em]">
                <textPath href="#dentist-badge-path" textLength="228">{BADGE}</textPath>
              </text>
            </svg>
            <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid size-[42%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent">
              <span className="absolute h-[34%] w-[3px] -translate-y-[40%] rounded-full bg-header-background" />
              <span className="absolute h-[3px] w-[28%] translate-x-[38%] rounded-full bg-header-background" />
            </span>
          </div>
        </div>

        {/* The words */}
        <div data-words>
          <h2 id="dentist-h" className="leading-[0.88] tracking-[-0.05em]">
            <span className="block overflow-hidden">
              <span data-line className="block text-[clamp(2rem,3.6vw,3.2rem)] text-muted/70">
                {first}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.18em] -mb-[0.12em]">
              <span data-line className="block text-[clamp(3.4rem,7vw,7.2rem)] text-brand">
                {rest.join(" ")}
              </span>
            </span>
          </h2>
          <p data-up className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-[16px] font-semibold">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
            {SITE.dentist.title}
          </p>
          {BIO.map((b, i) => (
            <p data-up key={b.slice(0, 16)} className={`mt-6 max-w-xl leading-[1.55] ${i === 0 ? "f-head text-[clamp(1.3rem,2vw,1.75rem)] font-medium tracking-[-0.015em]" : "text-[clamp(1.05rem,1.3vw,1.2rem)] text-muted"}`}>
              {b}
            </p>
          ))}
          <p data-up className="mt-8 text-[15px] font-semibold uppercase tracking-[0.08em] text-muted">Areas of practice</p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {FOCUS.map((f) => (
              <li key={f} data-chip className="rounded-full border-2 border-brand/15 bg-white px-4 py-2.5 text-[16px] font-semibold text-foreground">
                {f}
              </li>
            ))}
          </ul>
          <div data-up className="mt-10">
            <Button href="/book">Book a time with {SITE.dentist.name}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
