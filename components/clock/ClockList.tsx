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
   more than one visit.

   Picture-led: every treatment is a tall photo card, the dial and the
   time sitting on the photo and the name over a shade at the bottom.
   Tap a card and a panel slides up over the photo with the full
   description. As the cards scroll in, each photo opens from the
   bottom and drifts inside its frame, the same on every screen size.
   ================================================================== */

import Image from "next/image";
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
const PHOTO: Record<string, { src: string; pos?: string }> = {
  "check-up": { src: "room-wide", pos: "50% 35%" },
  assessment: { src: "xray-screen" },
  cleaning: { src: "chair-check" },
  gums: { src: "xray-desk", pos: "40% 40%" },
  fillings: { src: "xray-held", pos: "45% 40%" },
  crowns: { src: "xray-tall" },
  whitening: { src: "room-smile", pos: "50% 35%" },
  extractions: { src: "model-tall", pos: "50% 30%" },
  "root-canal": { src: "xray-tall-2" },
  dentures: { src: "xray-screen", pos: "30% 50%" },
  children: { src: "family-xray", pos: "30% 40%" },
};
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
    <svg viewBox="0 0 48 48" className="size-11 shrink-0 sm:size-12" aria-hidden="true">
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
    root.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
      const img = card.querySelector("img");
      gsap.fromTo(card, { clipPath: "inset(100% 0% 0% 0% round 22px)", y: 40 }, { clipPath: "inset(0% 0% 0% 0% round 22px)", y: 0, ease: "power2.out", scrollTrigger: { trigger: card, start: "top 95%", end: "top 55%", scrub: 0.6 } });
      gsap.fromTo(img, { yPercent: -8, scale: 1.2 }, { yPercent: 8, scale: 1.2, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, [f]);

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
        <ul data-rows className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((t) => {
            const on = open === t.id;
            const ph = PHOTO[t.id] ?? { src: "room-wide" };
            return (
              <li key={t.id} id={t.id} data-card className="relative aspect-[4/5] scroll-mt-28 overflow-hidden rounded-[22px] bg-header-background text-white">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : t.id)} className="absolute inset-0 text-left">
                  <Image src={`/photos/${ph.src}.webp`} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover" style={{ objectPosition: ph.pos ?? "50% 40%" }} />
                  <span aria-hidden="true" /* taste-skill-ignore: neutral scrim under text on a photo */ className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,30,51,.9)_8%,rgba(15,30,51,.25)_50%,rgba(15,30,51,.05)_75%)]" />
                  <span className="absolute left-4 top-4 grid place-items-center rounded-full bg-white p-1.5 sm:left-5 sm:top-5">
                    <Dial m={t.m} v={t.v} />
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-[14px] font-semibold text-brand sm:right-5 sm:top-5">{t.time}</span>
                  <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <span className="block text-[clamp(1.4rem,2.2vw,1.8rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{t.name}</span>
                    <span className="mt-2 block text-[16px] text-white/80">{t.short}</span>
                    <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#8fe0bb]">
                      {on ? "Close" : "What happens"} <span aria-hidden="true">{on ? "×" : "↑"}</span>
                    </span>
                  </span>
                </button>
                <div className={`pointer-events-none absolute inset-x-0 bottom-0 bg-white p-6 text-foreground transition-transform duration-500 ease-site ${on ? "translate-y-0" : "translate-y-full"}`} aria-hidden={!on}>
                  <p className="text-[14px] font-semibold text-brand">{t.time}</p>
                  <p className="mt-2 text-[17px] leading-[1.55]">{t.long}</p>
                  <p className="mt-3 text-[14px] font-semibold text-muted">Tap the photo to close</p>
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
