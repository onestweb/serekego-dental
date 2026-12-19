"use client";

/* ==================================================================
   CLOCK HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <ClockHero title="..." text="..." />

   Serekego's promise is time: book it, skip the queue. Every inner
   page opens on navy with a large clock face on the right that shows
   the real time in Welkom. Its hands sweep round to now on load, and
   the practice's working day (08:00 to 17:00) is drawn as a mint arc
   on the dial, so you can see at a glance how much of today is left.
   The title sits on the left with the open line under it.
   id="hero" keeps the navbar see-through over it.
   ================================================================== */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { gsap, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { salonNow } from "@/lib/hours";

type Props = { title: string; text: string; children?: ReactNode };

/* ==================================================================
   1. CONTENT
   ================================================================== */
const R = 120;
const pt = (h: number, r = R) => {
  const a = ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  return [150 + r * Math.cos(a), 150 + r * Math.sin(a)];
};
const arc = (from: number, to: number, r = R + 18) => {
  const [x1, y1] = pt(from, r);
  const [x2, y2] = pt(to, r);
  return `M${x1} ${y1} A${r} ${r} 0 ${to - from > 6 ? 1 : 0} 1 ${x2} ${y2}`;
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function ClockHero({ title, text, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  const [m, setM] = useState<number | null>(null);
  useEffect(() => {
    const f = requestAnimationFrame(() => setM(salonNow().minutes));
    const id = setInterval(() => setM(salonNow().minutes), 30_000);
    return () => {
      cancelAnimationFrame(f);
      clearInterval(id);
    };
  }, []);
  const hourDeg = m === null ? 300 : ((m / 60) % 12) * 30;
  const minDeg = m === null ? 60 : (m % 60) * 6;

  useGsap(ref, (root) => {
    revealWords(root.querySelectorAll("[data-word]"), 0.15);
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 16, duration: 0.9, delay: 0.5, ease: "power3.out" });
    gsap.from(root.querySelector("[data-dial]"), { scale: 0.85, autoAlpha: 0, duration: 1.2, ease: "expo.out" });
    const day = root.querySelector<SVGPathElement>("[data-day]");
    if (day) {
      const len = day.getTotalLength();
      gsap.fromTo(day, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, delay: 0.3, ease: "power2.inOut" });
    }
    gsap.from(root.querySelectorAll("[data-hand]"), { rotate: "-=360", transformOrigin: "150px 150px", duration: 1.8, ease: "expo.out", delay: 0.2 });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="overflow-hidden bg-header-background pb-[clamp(3rem,6vw,5rem)] pt-32 text-white lg:pt-36">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <div>
          <h1 id="page-h" className="text-[clamp(2.6rem,5.4vw,5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            <SplitWords>{title}</SplitWords>
          </h1>
          <p data-up className="mt-7 max-w-lg text-[19px] text-white/85">
            {text}
          </p>
          {open && (
            <p data-up className="mt-5 flex items-center gap-2.5 text-[16px] font-medium text-white/85">
              <span aria-hidden="true" className={`size-2.5 rounded-full ${open.open ? "bg-accent" : "bg-white/40"}`} />
              {open.line}
            </p>
          )}
          {children && (
            <div data-up className="mt-9">
              {children}
            </div>
          )}
        </div>
        <svg data-dial viewBox="0 0 300 300" className="mx-auto w-full max-w-[22rem]" role="img" aria-label="A clock showing the time in Welkom and the practice's working day, 08:00 to 17:00">
          <circle cx="150" cy="150" r={R} fill="rgba(255,255,255,.05)" />
          {Array.from({ length: 12 }, (_, h) => {
            const [x1, y1] = pt(h, R - 8);
            const [x2, y2] = pt(h, R - (h % 3 ? 16 : 26));
            return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,.55)" strokeWidth={h % 3 ? 2 : 4} strokeLinecap="round" />;
          })}
          <path data-day d={arc(8, 17)} fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" />
          <g data-hand style={{ transform: `rotate(${hourDeg}deg)`, transformOrigin: "150px 150px" }}>
            <line x1="150" y1="150" x2="150" y2="88" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          </g>
          <g data-hand style={{ transform: `rotate(${minDeg}deg)`, transformOrigin: "150px 150px" }}>
            <line x1="150" y1="150" x2="150" y2="52" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          </g>
          <circle cx="150" cy="150" r="7" fill="#fff" />
        </svg>
      </div>
    </section>
  );
}
