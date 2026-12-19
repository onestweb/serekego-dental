"use client";

/* ==================================================================
   TREATMENTS ON THE CLOCK (clock page)
   ------------------------------------------------------------------
   <ClockList />  id="on-the-clock"; each row keeps its treatment's id,
   so links like /clock#fillings land on it.

   Booking a time means knowing how long you'll be, so every treatment
   carries a small clock face with a mint slice the length of the
   appointment (a 30-minute check-up is half the dial). Treatments that
   need more than one visit get a dial split into that many slices.
   The slices sweep open as the rows scroll in. A filter at the top
   keeps only what fits the time you have: half an hour, an hour, or
   more than one visit. Each row opens for the full description.
   ================================================================== */

import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const mins = (t: string) => {
  const n = t.match(/(\d+)\s*(?:to\s*(\d+))?\s*minutes/);
  return n ? Number(n[2] ?? n[1]) : null;
};
const visits = (t: string) => (/two|2/i.test(t) ? 2 : /three|3/i.test(t) ? 3 : /week/i.test(t) ? 2 : 2);
const FILTERS = [
  { id: "all", label: "Everything" },
  { id: "30", label: "Half an hour" },
  { id: "60", label: "Up to an hour" },
  { id: "more", label: "More than one visit" },
];
const wedge = (frac: number) => {
  if (frac >= 1) return "M24 4 A20 20 0 1 1 23.99 4 Z";
  const a = frac * Math.PI * 2 - Math.PI / 2;
  const x = 24 + 20 * Math.cos(a);
  const y = 24 + 20 * Math.sin(a);
  return `M24 24 L24 4 A20 20 0 ${frac > 0.5 ? 1 : 0} 1 ${x} ${y} Z`;
};

function Dial({ m, v }: { m: number | null; v: number }) {
  return (
    <svg viewBox="0 0 48 48" className="size-16 shrink-0 sm:size-20" aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="var(--brand-light)" />
      {m !== null ? (
        <path data-wedge d={wedge(Math.min(1, m / 60))} fill="var(--accent)" />
      ) : (
        Array.from({ length: v }, (_, i) => {
          const a0 = (i / v) * Math.PI * 2 - Math.PI / 2 + 0.12;
          const a1 = ((i + 1) / v) * Math.PI * 2 - Math.PI / 2 - 0.12;
          return <path key={i} data-wedge d={`M24 24 L${24 + 20 * Math.cos(a0)} ${24 + 20 * Math.sin(a0)} A20 20 0 0 1 ${24 + 20 * Math.cos(a1)} ${24 + 20 * Math.sin(a1)} Z`} fill={i === 0 ? "var(--accent)" : "var(--brand)"} />;
        })
      )}
      <circle cx="24" cy="24" r="2.5" fill="var(--header-background)" />
    </svg>
  );
}

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function ClockList() {
  const ref = useRef<HTMLElement | null>(null);
  const [f, setF] = useState("all");
  const [open, setOpen] = useState<string | null>(null);
  const rows = TREATMENTS.map((t) => ({ ...t, m: mins(t.time), v: visits(t.time) })).filter((t) => f === "all" || (f === "more" ? t.m === null : t.m !== null && t.m <= Number(f)));

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-wedge]"), { scale: 0, transformOrigin: "24px 24px", duration: 0.9, ease: "back.out(1.6)", stagger: 0.04, scrollTrigger: { trigger: root.querySelector("[data-rows]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="on-the-clock" aria-labelledby="clock-h" className="py-section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="clock-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
            How long you&rsquo;ll be
          </h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by time">
            {FILTERS.map((x) => (
              <button key={x.id} type="button" aria-pressed={f === x.id} onClick={() => setF(x.id)} className={`min-h-11 rounded-control px-4 text-[15px] font-semibold transition-colors ${f === x.id ? "bg-header-background text-white" : "bg-surface hover:bg-surface-hover"}`}>
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <ul data-rows className="mt-10 grid gap-2">
          {rows.map((t) => {
            const on = open === t.id;
            return (
              <li key={t.id} id={t.id} className="scroll-mt-28 rounded-[22px] bg-surface">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : t.id)} className="grid w-full grid-cols-[auto_1fr] items-center gap-5 p-4 text-left sm:grid-cols-[auto_1fr_auto] sm:gap-7 sm:p-6">
                  <Dial m={t.m} v={t.v} />
                  <span>
                    <span className="block text-[clamp(1.25rem,2vw,1.6rem)] font-semibold tracking-[-0.02em]">{t.name}</span>
                    <span className="mt-1 block text-[16px] text-muted">{t.short}</span>
                  </span>
                  <span className="col-start-2 text-[16px] font-semibold text-brand sm:col-start-auto sm:text-right">{t.time}</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-site ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden">
                    <span className="block max-w-2xl px-4 pb-6 text-[17px] sm:pl-[8.5rem] sm:pr-6">{t.long}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-[15px] text-muted">Mint is your appointment. A dial cut into slices means the treatment is done over that many visits.</p>
      </div>
    </section>
  );
}
