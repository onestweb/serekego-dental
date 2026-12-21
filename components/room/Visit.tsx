"use client";

/* ==================================================================
   LOCATION AND HOURS ("Find us" on /room-204)
   ------------------------------------------------------------------
   <Visit />                 id="visit", home page preview
   <Visit id="find-us" full />   contact page, adds the landmark line

   The week as a timetable, no card. The address is set large at the
   top with the phone, email and buttons beside it. Under it each day
   is one row with a bar showing the hours the practice is open, drawn
   from left to right as it scrolls in; today's bar is blue and, while
   the page is open, a thin green line shows the time right now.
   The map runs below in a wide band that opens out as it arrives.
   Client reference: kopp "Scroll animations" and "Media showcase".

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import Reveal from "@/components/ui/reveal/Reveal";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { salonNow, WEEK } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Find the practice";
const FROM = 7 * 60; // the timetable runs from 07:00
const TO = 18 * 60; // to 18:00
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const pct = (m: number) => `${((m - FROM) / (TO - FROM)) * 100}%`;
const TICKS = ["07:00", "09:00", "11:00", "13:00", "15:00", "17:00"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Visit({ id = "visit", full = false }: { id?: string; full?: boolean }) {
  const open = useOpenState();
  const [now, setNow] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const tick = () => setNow(salonNow().minutes);
    const f = requestAnimationFrame(tick);
    const t = setInterval(tick, 60_000);
    return () => {
      cancelAnimationFrame(f);
      clearInterval(t);
    };
  }, []);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelectorAll("[data-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "expo.out", stagger: 0.07, scrollTrigger: { trigger: root.querySelector("[data-week]"), start: "top 80%", once: true } });
    const map = root.querySelector("[data-map]");
    gsap.fromTo(map, { clipPath: "inset(0% 10% 0% 10% round 32px)" }, { clipPath: "inset(0% 0% 0% 0% round 32px)", ease: "none", scrollTrigger: { trigger: map, start: "top 95%", end: "top 40%", scrub: 0.6 } });
  });

  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-section">
      <div ref={ref} className="wrap">
        <h2 id={`${id}-h`} className="text-[18px] font-semibold text-brand">
          {TITLE}
        </h2>

        <div className="mt-5 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <address className="not-italic">
            <span data-up className="f-head block text-[clamp(2.6rem,6.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
              {SITE.street.split(", ")[0]}
              <span className="mt-2 block text-[0.5em] tracking-[-0.03em]">{SITE.street.split(", ").slice(1).join(", ")}</span>
            </span>
            <span data-up className="mt-4 block text-[clamp(1.2rem,1.9vw,1.55rem)] text-muted">
              {SITE.streetLine2}, {SITE.town}
              {full && <span className="block text-[17px]">{SITE.landmark}.</span>}
            </span>
          </address>
          <div data-up className="lg:pb-2">
            {open && (
              <p className="flex items-center gap-2.5 text-[17px] font-medium">
                <span className={`size-2.5 rounded-full ${open.open ? "bg-accent" : "bg-muted"}`} aria-hidden="true" />
                {open.line}
              </p>
            )}
            <a href={`tel:${SITE.phone.tel}`} className="f-head mt-2 block py-1.5 text-[clamp(1.9rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] text-brand hover:text-accent">
              {SITE.phone.display}
            </a>
            <a href={`mailto:${SITE.email}`} className="inline-block py-2.5 text-[16px] underline decoration-accent decoration-2 underline-offset-4">
              {SITE.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={SITE.maps} external>
                Get directions
              </Button>
              <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>
                Call
              </Button>
            </div>
          </div>
        </div>

        {/* The week as a timetable */}
        <div data-week className="mt-[clamp(3.5rem,7vw,6rem)]">
          <div aria-hidden="true" className="ml-[clamp(6rem,12vw,9rem)] hidden justify-between text-[13px] font-medium text-muted sm:flex">
            {TICKS.map((t) => (
              <span key={t} className="tnum">
                {t}
              </span>
            ))}
          </div>
          <dl className="mt-3 grid gap-2.5">
            {WEEK.map((d, i) => {
              const today = open?.today === i;
              return (
                <div key={d.day} className="grid grid-cols-[clamp(6rem,12vw,9rem)_1fr] items-center gap-0">
                  <dt className={`text-[16px] font-semibold ${today ? "text-brand" : ""}`}>
                    {d.day}
                    {today && <span className="block text-[12px] font-semibold uppercase tracking-[0.08em] text-brand sm:ml-2 sm:inline sm:text-[13px] sm:normal-case sm:tracking-normal">today</span>}
                  </dt>
                  <dd className="relative h-11 rounded-full bg-surface">
                    <span className={`absolute inset-y-0 left-4 flex items-center text-[15px] tnum ${d.closed ? "text-muted" : "font-semibold sm:hidden"} ${today ? "text-brand" : ""}`}>{d.closed ? "Closed" : `${d.open}–${d.close}`}</span>
                    {!d.closed && (
                      <span data-bar className={`absolute inset-y-1 hidden origin-left items-center whitespace-nowrap rounded-full sm:flex px-4 text-[15px] font-semibold tnum ${today ? "bg-brand text-white" : "bg-[#cfe0f3] text-foreground"}`} style={{ left: pct(toMin(d.open)), right: `calc(100% - ${pct(toMin(d.close))})` }}>
                        {d.open}–{d.close}
                      </span>
                    )}
                    {today && now !== null && now > FROM && now < TO && <span aria-hidden="true" className="absolute -inset-y-1.5 w-[3px] rounded-full bg-accent" style={{ left: pct(now) }} />}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        <div data-map className="mt-[clamp(3.5rem,7vw,6rem)] h-[clamp(20rem,40vw,30rem)] overflow-hidden rounded-[32px] bg-surface">
          <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </Reveal>
  );
}
