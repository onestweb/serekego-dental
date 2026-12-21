"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   The two people beside Dr Serekego, each in a round portrait with a
   mint ring that fills like a clock face as it scrolls in. Stand-in
   photos and names (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-person]").forEach((p) => {
      const st = { trigger: p, start: "top 85%", end: "top 25%", scrub: 0.6 };
      const ring = p.querySelector<SVGCircleElement>("[data-ring]");
      if (ring) gsap.fromTo(ring, { strokeDasharray: 100, strokeDashoffset: 100 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: st });
      gsap.fromTo(p.querySelector("img"), { scale: 1.3 }, { scale: 1.02, ease: "none", scrollTrigger: { ...st } });
      gsap.fromTo(p.querySelector("[data-words]"), { autoAlpha: 0, x: 40 }, { autoAlpha: 1, x: 0, ease: "none", scrollTrigger: { trigger: p, start: "top 65%", end: "top 30%", scrub: 0.6 } });
    });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="team-h" className="text-[clamp(2.3rem,5vw,4.6rem)] leading-[1] tracking-[-0.04em]">
          Also in Room 204
        </h2>
        <ul className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-10">
          {TEAM.map((p, i) => (
            <li key={p.name} data-person className={`grid items-center gap-7 sm:grid-cols-[auto_1fr] sm:gap-9 ${i ? "lg:mt-28" : ""}`}>
              <div className="relative size-[min(72vw,17rem)]">
                <div className="absolute inset-3 overflow-hidden rounded-full bg-surface">
                  <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="17rem" className="object-cover" style={{ objectPosition: p.pos }} />
                </div>
                <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 -rotate-90">
                  <circle data-ring cx="50" cy="50" r="48.5" pathLength="100" fill="none" stroke="#8fe0bb" strokeWidth="3" />
                </svg>
              </div>
              <div data-words>
                <h3 className="text-[clamp(1.8rem,2.8vw,2.6rem)] leading-tight tracking-[-0.03em]">{p.name}</h3>
                <p className="mt-1 text-[17px] font-semibold text-brand">{p.role}</p>
                <p className="mt-3 max-w-xs text-[17px] leading-[1.55]">{p.text}</p>
                <p className="mt-2 text-[14px] text-muted">Sample profile</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
