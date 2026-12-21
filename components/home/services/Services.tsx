"use client";

/* ==================================================================
   04 THE CARE WE OFFER
   ------------------------------------------------------------------
   <Services />  id="services"

   The arc (after Framer "Arc Carousel Gallery"). The treatments ride
   the rim of a big clock face: photo cards stand along a wide arc,
   each tilted to follow the curve, the one at twelve o'clock upright
   and largest. The section pins to the screen on every device and
   the scroll turns the dial, one treatment after another, until the
   last one is at the top; then the page carries on. The arrows,
   arrow keys, a drag or a tap on a side card scroll the page to that
   treatment, so the dial and the scroll always agree. The card at
   the top is named below with the kind of care it is and a link.
   Reduced motion: no pin; the dial turns by the arrows, drag or tap.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, getLenis, ScrollTrigger, SplitWords, useGsap, watchVisible } from "@/components/ui/motion/motion";
import { GROUPS, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments, one turn at a time";
const TEXT = "General dentistry, starting with an examination. Turn the dial to see what each treatment is for.";
const SHOW: { id: string; src: string; pos?: string }[] = [
  { id: "check-up", src: "/photos/room-wide.webp", pos: "50% 35%" },
  { id: "cleaning", src: "/photos/xray-desk.webp" },
  { id: "fillings", src: "/photos/xray-held.webp" },
  { id: "extractions", src: "/photos/chair-check.webp" },
  { id: "root-canal", src: "/photos/model-tall.webp", pos: "50% 30%" },
  { id: "whitening", src: "/photos/room-smile.webp", pos: "50% 40%" },
  { id: "dentures", src: "/photos/family-xray.webp" },
  { id: "children", src: "/photos/xray-tall.webp" },
];
const STEP = 11; // degrees between cards on the rim
const START = 0; // the treatment at the top before the scroll turns the dial

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const dial = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(START);
  const api = useRef<{ to: (i: number) => void; follow: (p: number) => void } | null>(null);
  const scroll = useRef<ScrollTrigger | null>(null);
  // Turn to a treatment: while pinned, by scrolling the page to it; otherwise by turning the dial.
  const goTo = (i: number) => {
    const st = scroll.current;
    const k = Math.max(0, Math.min(n - 1, i));
    if (!st) { api.current?.to(k); return; }
    const y = st.start + ((st.end - st.start) * k) / (n - 1) + 1;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 0.9 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };
  const items = SHOW.map((s) => ({ ...s, t: TREATMENTS.find((t) => t.id === s.id)! })).filter((s) => s.t);
  const n = items.length;
  const t = items[on].t;
  const goToRef = useRef(goTo);
  useEffect(() => { goToRef.current = goTo; });

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    gsap.from(dial.current, { rotate: 40, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 65%", once: true } });
    // The pin: about half a screen of scroll per treatment, on every screen size.
    const st = ScrollTrigger.create({
      trigger: root.querySelector("[data-stage]"),
      start: "top top",
      end: () => `+=${innerHeight * 0.5 * (n - 1)}`,
      pin: true,
      refreshPriority: 1,
      anticipatePin: 1,
      onUpdate: (self) => api.current?.follow(self.progress),
    });
    scroll.current = st;
    return () => { scroll.current = null; st.kill(); };
  });

  useEffect(() => {
    const el = dial.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let a = -START * STEP, v = 0, target: number | null = -START * STEP, drag = false, lastX = 0, moved = 0, raf = 0, cur = START, follow = false;
    const R = () => Math.max(760, el.clientWidth * 0.95);

    const layout = () => {
      const r = R();
      cards.forEach((c, i) => {
        const deg = i * STEP + a;
        const rad = (deg * Math.PI) / 180;
        const x = Math.sin(rad) * r, y = r - Math.cos(rad) * r;
        const near = Math.max(0, 1 - Math.abs(deg) / (STEP * 1.2));
        c.style.transform = `translate(-50%, 0) translate(${x}px, ${y}px) rotate(${deg}deg) scale(${0.82 + near * 0.18})`;
        c.style.opacity = String(Math.abs(deg) > 70 ? 0 : 1);
        c.style.zIndex = String(100 - Math.round(Math.abs(deg)));
      });
      const idx = Math.max(0, Math.min(n - 1, Math.round(-a / STEP)));
      if (idx !== cur) { cur = idx; setOn(idx); }
    };
    const seen = watchVisible(el);
    const loop = () => {
      if (!seen.on) { raf = requestAnimationFrame(loop); return; }
      if (!drag) {
        if (target !== null) { a += (target - a) * (still ? 1 : 0.14); if (Math.abs(target - a) < 0.02) { a = target; target = null; } }
        else if (!follow) { a += v; v *= 0.92; if (Math.abs(v) < 0.05) { v = 0; target = Math.round(a / STEP) * STEP; } }
        a = Math.max(-(n - 1) * STEP - 6, Math.min(6, a));
      }
      layout();
      raf = requestAnimationFrame(loop);
    };
    const down = (e: PointerEvent) => { drag = true; target = null; lastX = e.clientX; moved = 0; v = 0; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; const d = (dx / el.clientWidth) * 60; a += d; v = still ? 0 : d; moved += Math.abs(dx); };
    const up = () => {
      if (!drag) return;
      drag = false;
      // While the scroll drives the dial, a drag picks the treatment and the page scrolls to it.
      if (follow) { const i = Math.round(-(a + v * 6) / STEP); v = 0; goToRef.current(i); return; }
      if (still || Math.abs(v) < 0.3) target = Math.round(a / STEP) * STEP;
    };
    const click = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
    api.current = {
      to: (i) => { target = -Math.max(0, Math.min(n - 1, i)) * STEP; v = 0; },
      // The scroll sets the angle directly; the loop eases the dial towards it.
      follow: (p) => { follow = true; if (!drag) { v = 0; target = -p * (n - 1) * STEP; } },
    };

    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("click", click, true);
    window.addEventListener("resize", layout);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); seen.stop(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("click", click, true); window.removeEventListener("resize", layout); };
  }, [n]);

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-x-clip">
      {/* The stage fills one screen so it can pin on phones too. */}
      <div data-stage className="flex min-h-svh flex-col justify-center overflow-hidden pb-[5.5rem] pt-[clamp(5.5rem,12svh,8rem)] sm:pb-[clamp(1.5rem,4svh,3rem)]">
        <div className="wrap w-full">
          <div className="grid gap-3 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-6">
            <h2 id="services-h" className="text-[clamp(2.3rem,min(6vw,7svh),5.6rem)] leading-[0.98] tracking-[-0.04em]">
              <SplitWords>{TITLE}</SplitWords>
            </h2>
            <p data-up className="max-w-sm text-[clamp(15px,2svh,18px)] text-muted">{TEXT}</p>
          </div>
        </div>

        <div
          ref={dial}
          tabIndex={0}
          aria-label="Treatments on a dial, scroll, drag or use the arrow keys"
          onKeyDown={(e) => { if (e.key === "ArrowRight") goTo(on + 1); if (e.key === "ArrowLeft") goTo(on - 1); }}
          className="relative mt-[clamp(1.5rem,5svh,3.5rem)] h-[clamp(12rem,31svh,28rem)] shrink-0 sm:h-[clamp(14rem,40svh,28rem)] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-brand"
        >
          {items.map((s, i) => (
            <button key={s.id} type="button" data-card tabIndex={-1} aria-hidden={i !== on} onClick={() => goTo(i)} className="absolute left-1/2 top-0 aspect-[3/4] w-[min(46vw,15rem,20svh)] sm:w-[min(46vw,15rem,25svh)] origin-[50%_50%] overflow-hidden rounded-media will-change-transform">
              <Image src={s.src} alt="" fill sizes="15rem" draggable={false} className="pointer-events-none object-cover" style={{ objectPosition: s.pos ?? "50% 40%" }} />
            </button>
          ))}
        </div>

        <div className="wrap w-full text-center" aria-live="polite">
          <p className="f-head text-[clamp(1.05rem,min(2vw,2.4svh),1.4rem)] font-semibold leading-none tracking-[-0.04em] text-brand ">{GROUPS.find((g) => g.id === t.group)?.name}</p>
          <h3 className="mt-2 text-[clamp(1.5rem,min(3.4vw,4svh),2.8rem)] leading-[1.02] tracking-[-0.03em]">{t.name}</h3>
          <p className="mx-auto mt-2 max-w-md text-[clamp(15px,2svh,17px)] text-muted">{t.short}</p>
          <div className="mt-[clamp(1rem,3svh,2rem)] flex flex-wrap items-center justify-center gap-3">
            <button type="button" onClick={() => goTo(on - 1)} aria-label="Previous treatment" className="grid size-12 place-items-center rounded-full bg-surface text-[20px]">←</button>
            <Link href={`/treatments#${t.id}`} className="px-3 text-[17px] font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">What it involves</Link>
            <button type="button" onClick={() => goTo(on + 1)} aria-label="Next treatment" className="grid size-12 place-items-center rounded-full bg-foreground text-[20px] text-white">→</button>
          </div>
          {/* Where the scroll is: one tick per treatment */}
          <ol aria-hidden="true" className="mt-[clamp(1rem,2.5svh,1.75rem)] flex justify-center gap-1.5">
            {items.map((s, i) => (
              <li key={s.id} className={`h-1.5 rounded-full transition-all duration-500 ${i === on ? "w-7 bg-brand" : i < on ? "w-1.5 bg-accent" : "w-1.5 bg-border-strong"}`} />
            ))}
          </ol>
        </div>
      </div>

      <div className="wrap pb-section text-center">
        <Button href="/treatments" variant="ghost">All treatments</Button>
      </div>
    </section>
  );
}
