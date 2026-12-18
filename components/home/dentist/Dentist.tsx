"use client";

/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   A split screen, edge to edge, no card. The treatment room fills the
   left half from the edge of the page to the middle and opens like a
   shutter (two halves parting) as it scrolls in, then drifts slowly
   inside its frame. On the right the name is stacked in two very
   large lines, "Dr" small and pale over "Serekego", with the
   biography and the areas of practice written as plain sentences.
   Client references: Lazman Studio "Team: The Diptych", kopp
   "Media showcase" and "Parallax".

   TO CONFIRM: full name, qualifications, areas of practice and a real
   portrait. The photo shows the room, not a person, so no stranger is
   ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ROOM = { src: "/photos/surgery-room-team.jpg", alt: "The treatment room: a dental chair, overhead light and instruments", pos: "45% 50%" };
const BIO = [
  "Dr Serekego looks after patients of every age at the Medicyn Forum, from children's first check-ups to fillings, extractions and dentures.", // CONFIRM
  "Patients are seen at their booked time, with room in every appointment to ask questions.",
];
const FOCUS = "General dentistry, family and children's care, extractions and fillings."; // CONFIRM

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);
  const [first, ...rest] = SITE.dentist.name.split(" ");

  useGsap(ref, (root) => {
    const pic = root.querySelector("[data-pic]");
    gsap.fromTo(pic, { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.inOut", scrollTrigger: { trigger: root, start: "top 85%", end: "top 25%", scrub: 0.6 } });
    gsap.fromTo(root.querySelector("[data-pic] img"), { scale: 1.25, xPercent: -4 }, { scale: 1.08, xPercent: 4, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 55%", once: true } });
    tl.from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.1 }).from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out" }, 0.35);
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="grid lg:min-h-[90svh] lg:grid-cols-2">
      <div data-pic className="relative min-h-[28rem] overflow-hidden lg:min-h-0">
        <Image src={ROOM.src} alt={ROOM.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: ROOM.pos }} />
      </div>

      <div className="flex flex-col justify-center px-[var(--gutter)] py-[clamp(4rem,9vw,7rem)] lg:pl-[clamp(3rem,6vw,6rem)]">
        <h2 id="dentist-h" className="leading-[0.88] tracking-[-0.05em]">
          <span className="block overflow-hidden">
            <span data-line className="block text-[clamp(2rem,3.6vw,3.2rem)] text-muted/70">
              {first}
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.18em] -mb-[0.12em]">
            <span data-line className="block text-[clamp(3.4rem,6.6vw,6.8rem)] text-brand">
              {rest.join(" ")}
            </span>
          </span>
        </h2>
        <p data-up className="mt-6 text-[18px] font-semibold">
          {SITE.dentist.title}
        </p>
        {BIO.map((b) => (
          <p data-up key={b.slice(0, 16)} className="mt-5 max-w-lg text-[clamp(1.1rem,1.4vw,1.3rem)] leading-[1.6]">
            {b}
          </p>
        ))}
        <p data-up className="mt-7 max-w-lg text-[17px] leading-[1.6] text-muted">
          <span className="font-semibold text-foreground">Areas of practice: </span>
          {FOCUS}
        </p>
      </div>
    </section>
  );
}
