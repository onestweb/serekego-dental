"use client";

/* ==================================================================
   TREATMENTS (Treatments page)
   ------------------------------------------------------------------
   <ClockList />  id="treatment-list"; each card keeps its treatment's
   id, so links like /treatments#fillings open it.

   Picture-led: every treatment is a tall photo card with its name over
   a shade at the bottom. As the cards scroll in, each photo opens from
   the bottom and drifts inside its frame, the same on every screen
   size. Tapping a card opens it across the full width of the list:
   the photo on one side, and on the other what it is, why it might be
   recommended, what generally happens and what to ask. Filters at the
   top narrow the list to one kind of care.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { getLenis, gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import TreatmentFacts from "@/components/ui/treatment/TreatmentFacts";
import { EXAM_NOTE, GROUPS, TREATMENTS, type Group } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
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
const SHORT: Record<Group, string> = { prevention: "Prevention", repair: "Repairs", pain: "Tooth pain", replace: "Missing teeth", appearance: "Appearance", children: "Children" };
const FILTERS: { id: "all" | Group; label: string }[] = [{ id: "all", label: "Everything" }, ...GROUPS.map((g) => ({ id: g.id, label: SHORT[g.id] }))];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function ClockList() {
  const ref = useRef<HTMLElement | null>(null);
  const [f, setF] = useState<"all" | Group>("all");
  const [open, setOpen] = useState<string | null>(null);
  const rows = TREATMENTS.filter((t) => f === "all" || t.group === f);

  // Arriving with #fillings opens that card
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!TREATMENTS.some((t) => t.id === id)) return;
    const raf = requestAnimationFrame(() => setOpen(id));
    return () => cancelAnimationFrame(raf);
  }, []);

  // An opened card changes the height of the list: measure again, then bring it into view
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const el = open ? document.getElementById(open) : null;
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { offset: -112, duration: 0.9 });
      else el.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useGsap(
    ref,
    (root) => {
      root.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
        gsap.fromTo(card, { clipPath: "inset(100% 0% 0% 0% round 22px)", y: 40 }, { clipPath: "inset(0% 0% 0% 0% round 22px)", y: 0, ease: "power2.out", scrollTrigger: { trigger: card.parentElement, start: "top 95%", end: "top 55%", scrub: 0.6 } });
        gsap.fromTo(card.querySelector("img"), { yPercent: -8, scale: 1.2 }, { yPercent: 8, scale: 1.2, ease: "none", scrollTrigger: { trigger: card.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    [f],
  );

  return (
    <section ref={ref} id="treatment-list" aria-labelledby="list-h" className="py-section">
      <div className="wrap">
        <h2 id="list-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          What would you like to know about?
        </h2>
        <p className="mt-5 max-w-xl text-[18px] text-muted">{EXAM_NOTE}</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter treatments">
          {FILTERS.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={f === x.id}
              onClick={() => {
                setOpen(null);
                setF(x.id);
              }}
              className={`min-h-11 rounded-control px-4 text-[15px] font-semibold transition-colors ${f === x.id ? "bg-header-background text-white" : "bg-surface hover:bg-surface-hover"}`}
            >
              {x.label}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((t) => {
            const on = open === t.id;
            const ph = PHOTO[t.id] ?? { src: "room-wide" };
            return (
              <li key={t.id} id={t.id} className={`scroll-mt-28 ${on ? "col-span-full" : ""}`}>
                <div data-card className={`overflow-hidden rounded-[22px] text-white ${on ? "grid bg-surface lg:grid-cols-[0.85fr_1.15fr]" : "bg-header-background"}`}>
                  <button type="button" aria-expanded={on} aria-controls={`${t.id}-more`} onClick={() => setOpen(on ? null : t.id)} className={`relative block w-full overflow-hidden text-left ${on ? "aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]" : "aspect-[4/5]"}`}>
                    <Image src={`/photos/${ph.src}.webp`} alt="" fill sizes="(min-width:1024px) 40vw, (min-width:640px) 45vw, 92vw" className="object-cover" style={{ objectPosition: ph.pos ?? "50% 40%" }} />
                    <span aria-hidden="true" /* taste-skill-ignore: neutral scrim under text on a photo */ className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,30,51,.9)_8%,rgba(15,30,51,.25)_50%,rgba(15,30,51,.05)_75%)]" />
                    <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                      <span className="block text-[clamp(1.4rem,2.2vw,1.8rem)] font-semibold leading-[1.1] tracking-[-0.02em]">{t.name}</span>
                      <span className="mt-2 block text-[16px] text-white/85">{t.short}</span>
                      <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-[#8fe0bb]">
                        {on ? "Close" : "What it involves"} <span aria-hidden="true">{on ? "×" : "+"}</span>
                      </span>
                    </span>
                  </button>
                  {on && (
                    <div id={`${t.id}-more`} className="p-6 text-foreground sm:p-10 lg:self-center lg:p-14">
                      <p className="text-[clamp(1.2rem,1.7vw,1.45rem)] font-semibold leading-[1.4]">{t.long}</p>
                      <TreatmentFacts t={t} className="mt-7" />
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-card bg-header-background p-7 text-white sm:p-10">
          <div>
            <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-semibold tracking-[-0.02em]">Not sure what to book?</h3>
            <p className="mt-2 max-w-xl text-[17px] text-white/80">Ask for an assessment. The dentist examines you first and then explains the options.</p>
          </div>
          <Button href="/#book" variant="mint">
            Request an assessment
          </Button>
        </div>
      </div>
    </section>
  );
}
