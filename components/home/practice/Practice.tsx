"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  id="practice" (nav: About the practice)

   Two clocks, side by side, run by the scroll. The section pins on
   every screen size and the scroll is the time passing:
   - Left, on the pale card, a walk-in queue: from 08:00 both hands
     keep spinning, a grey wedge of lost morning grows round the
     face, the "waited" counter climbs past four hours and the
     "now serving" ticket crawls up but never reaches your number.
   - Right, on the navy card, your booked time: from 10:00 the minute
     hand sweeps half the face, a mint arc fills the rim, it stops at
     10:30 and a stamp lands: "Seen at 10:00. Home by 10:30."
   The difference is the picture: one clock that never stops, one
   that is finished early. Below the pin, a photo opens beside two
   paragraphs on what the practice is and how it works.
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
const TITLE = "A dental practice that runs on time";
const QUEUE = { label: "A walk-in queue", from: 8, hours: 4.5, ticketFrom: 12, ticketTo: 31, yours: 47 };
const BOOKED = { label: `Your time at ${SITE.short}`, from: 10, minutes: 30, stamp: "Seen at 10:00. Home by 10:30." };
const PARAS = [
  `${SITE.name} is a general dental practice in the Medicyn Forum on Bok Street, in the middle of Welkom. Families, students and people working in town come to us for check-ups, fillings, extractions and everything in between.`,
  "Every patient gets their own time. You choose it, we hold it, and the dentist sees you when you arrive, with time to explain what we find and what it costs before anything is done.",
];
const PHOTO = { src: "/photos/model-tall.webp", alt: "A dentist examining a patient's teeth through a dental microscope", pos: "50% 30%" };

/* Final states, also what reduced motion shows. */
const fmtWait = (h: number) => `${Math.floor(h)} h ${String(Math.floor((h % 1) * 60)).padStart(2, "0")}`;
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
   kind "queue": grey wedge of waited time. kind "booked": mint arc on
   the rim for the booked half hour. Hands are rotated by the scroll.
   ================================================================== */
function Face({ kind }: { kind: "queue" | "booked" }) {
  const dark = kind === "booked";
  const ink = dark ? "#ffffff" : "var(--foreground)";
  const q = QUEUE.from * 30, endH = (QUEUE.from + QUEUE.hours) * 30;
  return (
    <svg viewBox="0 0 200 200" className="block w-full" aria-hidden="true">
      <circle cx="100" cy="100" r="94" fill={dark ? "#16294a" : "#ffffff"} />
      {kind === "queue" && <path data-wedge d={wedge(q, endH)} fill="#cfd9e6" />}
      {kind === "booked" && (
        <circle data-arc cx="100" cy="100" r="88" fill="none" stroke="var(--accent)" strokeWidth="10" strokeLinecap="round" pathLength={60} strokeDasharray="30 60" transform="rotate(-90 100 100)" />
      )}
      {Array.from({ length: 60 }, (_, i) => (
        <line key={i} x1="100" y1={i % 5 ? 14 : 12} x2="100" y2={i % 5 ? 18 : 24} stroke={ink} strokeOpacity={i % 5 ? 0.3 : 0.85} strokeWidth={i % 5 ? 1.2 : 3} strokeLinecap="round" transform={`rotate(${i * 6} 100 100)`} />
      ))}
      <line data-hour x1="100" y1="100" x2="100" y2="52" stroke={ink} strokeWidth="7" strokeLinecap="round" style={{ transformOrigin: "100px 100px", transform: `rotate(${kind === "queue" ? endH : (BOOKED.from + BOOKED.minutes / 60) * 30}deg)` }} />
      <line data-minute x1="100" y1="100" x2="100" y2="30" stroke={dark ? "var(--accent)" : "var(--brand)"} strokeWidth="4" strokeLinecap="round" style={{ transformOrigin: "100px 100px", transform: `rotate(${kind === "queue" ? (QUEUE.hours % 1) * 360 : BOOKED.minutes * 6}deg)` }} />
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
    const qHour = $<SVGLineElement>("[data-panel='queue'] [data-hour]"), qMin = $<SVGLineElement>("[data-panel='queue'] [data-minute]"), qWedge = $<SVGPathElement>("[data-wedge]");
    const bHour = $<SVGLineElement>("[data-panel='booked'] [data-hour]"), bMin = $<SVGLineElement>("[data-panel='booked'] [data-minute]"), bArc = $<SVGCircleElement>("[data-arc]");
    const qWait = $<HTMLElement>("[data-qwait]"), qNow = $<HTMLElement>("[data-qnow]"), qClock = $<HTMLElement>("[data-qclock]");
    const bClock = $<HTMLElement>("[data-bclock]"), bLeft = $<HTMLElement>("[data-bleft]"), stamp = $<HTMLElement>("[data-stamp]");
    const qPanel = $<HTMLElement>("[data-panel='queue']");

    const stampIn = gsap.fromTo(stamp, { autoAlpha: 0, scale: 1.8, rotate: -18 }, { autoAlpha: 1, scale: 1, rotate: -7, duration: 0.45, ease: "back.out(2.2)", paused: true });
    let stamped = false;

    const draw = (p: number) => {
      // queue: four and a half hours across the whole scroll, and it never stops
      const h = QUEUE.hours * p;
      const hourDeg = (QUEUE.from + h) * 30;
      qHour.style.transform = `rotate(${hourDeg}deg)`;
      qMin.style.transform = `rotate(${h * 360}deg)`;
      qWedge.setAttribute("d", h > 0.01 ? wedge(QUEUE.from * 30, hourDeg) : "M100 100 Z");
      qWait.textContent = fmtWait(h);
      qClock.textContent = fmtClock(QUEUE.from + h);
      qNow.textContent = String(Math.round(QUEUE.ticketFrom + (QUEUE.ticketTo - QUEUE.ticketFrom) * p));
      qPanel.style.setProperty("--shake", p > 0.7 ? `${Math.sin(p * 220) * (p - 0.7) * 6}deg` : "0deg");
      // booked: the half hour runs in the first third, then stops
      const b = Math.min(1, p / 0.33);
      const m = BOOKED.minutes * b;
      bHour.style.transform = `rotate(${(BOOKED.from + m / 60) * 30}deg)`;
      bMin.style.transform = `rotate(${m * 6}deg)`;
      bArc.setAttribute("stroke-dasharray", `${m.toFixed(2)} 60`);
      bClock.textContent = fmtClock(BOOKED.from + m / 60);
      bLeft.textContent = b < 1 ? `${Math.ceil(BOOKED.minutes - m)} min to go` : "Done";
      if (p > 0.36 && !stamped) { stamped = true; stampIn.play(); }
      if (p < 0.3 && stamped) { stamped = false; stampIn.reverse(); }
    };
    draw(0);

    const st = ScrollTrigger.create({
      trigger: $("[data-stage]"),
      start: "top top",
      end: () => `+=${innerHeight * 1.6}`,
      pin: true,
      refreshPriority: 2,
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
            {/* The walk-in queue */}
            <div data-panel="queue" className="relative flex flex-col rounded-card bg-surface p-[clamp(0.9rem,2.5vw,2.25rem)] [transform:rotate(var(--shake,0deg))]">
              <p className="text-[clamp(14px,1.6vw,1.35rem)] font-semibold text-muted">{QUEUE.label}</p>
              <div className="mx-auto my-[clamp(0.75rem,3svh,2rem)] w-[min(100%,34svh,19rem)]">
                <Face kind="queue" />
              </div>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <p className="f-head text-[clamp(1.5rem,min(4.2vw,5svh),3.6rem)] font-semibold leading-none tracking-[-0.04em] text-foreground tnum">
                  <span data-qwait>{fmtWait(QUEUE.hours)}</span>
                  <span className="mt-1 block text-[clamp(12px,1.2vw,15px)] font-normal tracking-normal text-muted">waited, and counting</span>
                </p>
                <p className="text-[clamp(12px,1.2vw,15px)] leading-snug text-muted tnum">
                  It&rsquo;s <span data-qclock className="font-semibold text-foreground">{fmtClock(QUEUE.from + QUEUE.hours)}</span>
                  <br />
                  Now serving <span data-qnow className="font-semibold text-foreground">{QUEUE.ticketTo}</span>, you&rsquo;re {QUEUE.yours}
                </p>
              </div>
            </div>

            {/* Your booked time */}
            <div data-panel="booked" className="relative flex flex-col rounded-card bg-header-background p-[clamp(0.9rem,2.5vw,2.25rem)] text-white">
              <p className="text-[clamp(14px,1.6vw,1.35rem)] font-semibold text-[#8fe0bb]">{BOOKED.label}</p>
              <div className="relative mx-auto my-[clamp(0.75rem,3svh,2rem)] w-[min(100%,34svh,19rem)]">
                <Face kind="booked" />
                <p data-stamp className="absolute -right-1 bottom-0 max-w-[11ch] rounded-[14px] border-[3px] border-[#8fe0bb] bg-header-background px-2.5 py-1.5 text-center text-[clamp(11px,1.3vw,16px)] font-semibold uppercase leading-tight tracking-[0.04em] text-[#8fe0bb] [transform:rotate(-7deg)] sm:-right-4">
                  {BOOKED.stamp}
                </p>
              </div>
              <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <p className="f-head text-[clamp(1.5rem,min(4.2vw,5svh),3.6rem)] font-semibold leading-none tracking-[-0.04em] tnum">
                  <span data-bclock>{fmtClock(BOOKED.from + BOOKED.minutes / 60)}</span>
                  <span data-bleft className="mt-1 block text-[clamp(12px,1.2vw,15px)] font-normal tracking-normal text-white/70">Done</span>
                </p>
                <p className="text-[clamp(12px,1.2vw,15px)] leading-snug text-white/70">
                  {BOOKED.minutes} minutes,
                  <br />
                  kept
                </p>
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
              <Button href="/clock">See our treatments</Button>
              <Button href="/room-204#find-us" variant="ghost">
                Find us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
