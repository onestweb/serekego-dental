"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  id="practice"

   Two clocks, side by side, run by the scroll. The section pins on
   every screen size and the scroll is the time passing:
   - Left, on the pale card, what you ask for: the hands run from
     08:00 to 12:00 and a wedge fills the morning, the part of the day
     you prefer.
   - Right, on the navy card, what reception answers: the hands move to
     one exact time inside that morning, a mint ring closes round the
     face and a stamp lands: "Confirmed".
   It is an example of how a request becomes an appointment, not a
   promise about waiting. Below the pin, a photo opens beside two
   paragraphs on the practice.
   Reduced motion: no pin; both clocks show their final state.

   Sections in this file:
     1. CONTENT
     2. CLOCK FACE
     3. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, ScrollTrigger, SplitWords, useGsap, revealWords } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "You ask. We confirm the time.";
const ASKED = { label: "You choose a part of the day", from: 8, to: 12, big: "Morning", small: "your preference" };
const EXACT = { label: "Reception confirms the exact time", from: 8, at: 10, stamp: "Confirmed", waiting: "checking the diary", done: "your appointment" };
const NOTE = "An example request.";
const PARAS = [
  `${SITE.name} is a general dental practice in Room 204 of the Medicyn Forum on Bok Street, in the middle of Welkom.`,
  "Tell us when you are free and what brings you in. Your appointment is set once reception replies with a time. At the visit, the dentist examines you, explains what was found and answers your questions about the options and costs.",
];
const PHOTO = { src: "/photos/model-tall.webp", alt: "A dentist examining a patient's teeth through a dental microscope", pos: "50% 30%" };

/* Final states, also what reduced motion shows. */
const fmtClock = (h: number) => `${String(Math.floor(h) % 12 || 12).padStart(2, "0")}:${String(Math.floor((h % 1) * 60 + 1e-6)).padStart(2, "0")}`;

/* Wedge from one hour angle to another, as an SVG path on a 200 box. */
function wedge(fromDeg: number, toDeg: number, r = 84) {
  const pt = (d: number) => [100 + r * Math.sin((d * Math.PI) / 180), 100 - r * Math.cos((d * Math.PI) / 180)];
  const [x1, y1] = pt(fromDeg), [x2, y2] = pt(toDeg);
  const large = toDeg - fromDeg > 180 ? 1 : 0;
  return `M100 100 L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

/* ==================================================================
   2. CLOCK FACE
   ------------------------------------------------------------------
   kind "asked": a wedge over the part of the day. kind "exact": a mint
   ring that closes when the time is confirmed. The scroll turns the
   hands.
   ================================================================== */
function Face({ kind }: { kind: "asked" | "exact" }) {
  const dark = kind === "exact";
  const ink = dark ? "#ffffff" : "var(--foreground)";
  const endH = (dark ? EXACT.at : ASKED.to) * 30;
  return (
    <svg viewBox="0 0 200 200" className="block w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="94" fill={dark ? "#16294a" : "#ffffff"} />
      {!dark && <path data-wedge d={wedge(ASKED.from * 30, endH)} fill="#bfe8d3" />}
      {dark && (
        <circle data-arc cx="100" cy="100" r="88" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" pathLength={60} strokeDasharray="60 60" transform="rotate(-90 100 100)" />
      )}
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} x1="100" y1={i % 5 ? 14 : 12} x2="100" y2={i % 5 ? 18 : 24} stroke={ink} strokeOpacity={i % 5 ? 0.3 : 0.85} strokeWidth={i % 5 ? 1.2 : 3} strokeLinecap="round" transform={`rotate(${i * 6} 100 100)`} />
      ))}
      <line data-hour x1="100" y1="100" x2="100" y2="52" stroke={ink} strokeWidth="7" strokeLinecap="round" style={{ transformOrigin: "100px 100px", transform: `rotate(${endH}deg)` }} />
      <line data-minute x1="100" y1="100" x2="100" y2="30" stroke={dark ? "var(--accent)" : "var(--brand)"} strokeWidth="4" strokeLinecap="round" style={{ transformOrigin: "100px 100px", transform: "rotate(0deg)" }} />
      <circle cx="100" cy="100" r="6" fill={ink} />
    </svg>
  );
}

/* ==================================================================
   3. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.timeline({ scrollTrigger: { trigger: root, start: "top 75%", once: true } }).add(revealWords(root.querySelectorAll("[data-word]")));
    gsap.from(root.querySelectorAll("[data-panel]"), { y: 60, autoAlpha: 0, duration: 1.1, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });

    const $ = <T extends Element>(sel: string) => root.querySelector<T>(sel)!;
    const aHour = $<SVGLineElement>("[data-panel='asked'] [data-hour]"), aMin = $<SVGLineElement>("[data-panel='asked'] [data-minute]"), aWedge = $<SVGPathElement>("[data-wedge]"), aClock = $<HTMLElement>("[data-aclock]");
    const eHour = $<SVGLineElement>("[data-panel='exact'] [data-hour]"), eMin = $<SVGLineElement>("[data-panel='exact'] [data-minute]"), eArc = $<SVGCircleElement>("[data-arc]");
    const eClock = $<HTMLElement>("[data-eclock]"), eNote = $<HTMLElement>("[data-enote]"), stamp = $<HTMLElement>("[data-stamp]");

    const stampIn = gsap.fromTo(stamp, { autoAlpha: 0, scale: 1.8, rotate: -18 }, { autoAlpha: 1, scale: 1, rotate: -7, duration: 0.45, ease: "back.out(2.2)", paused: true });
    let stamped = false;
    const part = (p: number, from: number, to: number) => Math.min(1, Math.max(0, (p - from) / (to - from)));

    const draw = (p: number) => {
      // asked: the morning fills in the first half of the scroll
      const a = ASKED.from + (ASKED.to - ASKED.from) * part(p, 0, 0.48);
      aHour.style.transform = `rotate(${a * 30}deg)`;
      aMin.style.transform = `rotate(${(a % 1) * 360}deg)`;
      aWedge.setAttribute("d", a - ASKED.from > 0.01 ? wedge(ASKED.from * 30, a * 30) : "M100 100 Z");
      aClock.textContent = `${fmtClock(ASKED.from)} to ${fmtClock(a)}`;
      // exact: then reception settles on one time inside it
      const e = part(p, 0.45, 0.84);
      const h = EXACT.from + (EXACT.at - EXACT.from) * e;
      eHour.style.transform = `rotate(${h * 30}deg)`;
      eMin.style.transform = `rotate(${(h % 1) * 360}deg)`;
      eArc.setAttribute("stroke-dasharray", `${(60 * e).toFixed(2)} 60`);
      eClock.textContent = e > 0 ? fmtClock(h) : "--:--";
      eNote.textContent = e < 1 ? EXACT.waiting : EXACT.done;
      if (e === 1 && !stamped) { stamped = true; stampIn.play(); }
      if (e < 0.97 && stamped) { stamped = false; stampIn.reverse(); }
    };
    draw(0);

    const st = ScrollTrigger.create({
      trigger: $("[data-stage]"),
      start: "top top",
      end: () => `+=${innerHeight * 1.6}`,
      pin: true,
      refreshPriority: 3, // first pin on the page, measured first
      anticipatePin: 1,
      scrub: 0.5,
      onUpdate: (self) => draw(self.progress),
    });

    gsap.fromTo($("[data-pic]"), { clipPath: "inset(0% 0% 100% 0% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 28px)", ease: "none", scrollTrigger: { trigger: $("[data-pic]"), start: "top 90%", end: "top 40%", scrub: 0.6 } });
    gsap.fromTo($("[data-pic] img"), { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.15, ease: "none", scrollTrigger: { trigger: $("[data-pic]"), start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: $("[data-copy]"), start: "top 80%", once: true } });
    return () => { st.kill(); stampIn.kill(); };
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="overflow-x-clip">
      <div data-stage className="flex min-h-svh flex-col justify-center pb-[clamp(1.5rem,4svh,3rem)] pt-[clamp(5.5rem,12svh,8rem)]">
        <div className="wrap w-full">
          <h2 id="practice-h" className="max-w-[16ch] text-[clamp(2.3rem,min(6vw,7svh),5.6rem)] leading-[0.98] tracking-[-0.04em]">
            <SplitWords>{TITLE}</SplitWords>
          </h2>

          <div className="mt-[clamp(1.5rem,5svh,3.5rem)] grid grid-cols-2 gap-[clamp(0.6rem,2vw,1.75rem)]">
            {/* What you ask for */}
            <div data-panel="asked" className="relative flex flex-col rounded-card bg-surface p-[clamp(0.9rem,2.5vw,2.25rem)]">
              <p className="text-[clamp(14px,1.6vw,1.35rem)] font-semibold leading-tight text-muted">{ASKED.label}</p>
              <div className="mx-auto my-[clamp(0.75rem,3svh,2rem)] w-[min(100%,34svh,19rem)]">
                <Face kind="asked" />
              </div>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <p className="f-head text-[clamp(1.35rem,min(4.2vw,5svh),3.6rem)] font-semibold leading-none tracking-[-0.04em]">
                  {ASKED.big}
                  <span className="mt-1 block text-[clamp(12px,1.2vw,15px)] font-normal tracking-normal text-muted">{ASKED.small}</span>
                </p>
                <p data-aclock className="text-[clamp(12px,1.2vw,15px)] leading-snug text-muted tnum">
                  {fmtClock(ASKED.from)} to {fmtClock(ASKED.to)}
                </p>
              </div>
            </div>

            {/* What reception confirms */}
            <div data-panel="exact" className="relative flex flex-col rounded-card bg-header-background p-[clamp(0.9rem,2.5vw,2.25rem)] text-white">
              <p className="text-[clamp(14px,1.6vw,1.35rem)] font-semibold leading-tight text-[#8fe0bb]">{EXACT.label}</p>
              <div className="relative mx-auto my-[clamp(0.75rem,3svh,2rem)] w-[min(100%,34svh,19rem)]">
                <Face kind="exact" />
                <p data-stamp className="absolute -right-1 bottom-0 rounded-[14px] border-[3px] border-[#8fe0bb] bg-header-background px-2.5 py-1.5 text-center text-[clamp(11px,1.3vw,16px)] font-semibold uppercase leading-tight tracking-[0.04em] text-[#8fe0bb] [transform:rotate(-7deg)] sm:-right-4">
                  {EXACT.stamp}
                </p>
              </div>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <p className="f-head text-[clamp(1.35rem,min(4.2vw,5svh),3.6rem)] font-semibold leading-none tracking-[-0.04em] tnum">
                  <span data-eclock>{fmtClock(EXACT.at)}</span>
                  <span data-enote className="mt-1 block text-[clamp(12px,1.2vw,15px)] font-normal tracking-normal text-white/70">{EXACT.done}</span>
                </p>
                <p className="text-[clamp(12px,1.2vw,15px)] leading-snug text-white/70">{NOTE}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap pb-section">
        <div data-copy className="mt-[clamp(2rem,6vw,5rem)] grid items-end gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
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
              <Button href="/treatments">See the treatments</Button>
              <Button href="/#find-us" variant="ghost">
                Find us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
