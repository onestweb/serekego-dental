"use client";

/* ==================================================================
   04 THE CARE WE OFFER
   ------------------------------------------------------------------
   <Services />  id="services"

   The arc (after Framer "Arc Carousel Gallery"). The treatments ride
   the rim of a big clock face: photo cards stand along a wide arc,
   each tilted to follow the curve, the one at twelve o'clock upright
   and largest. Drag sideways (mouse or finger) to turn the dial; it
   coasts and then clicks into place on the nearest card. The arrows,
   arrow keys or a tap on a side card turn it one step. The card at
   the top is named below with its time in the chair and a link.
   Reduced motion: the dial turns without coasting.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "The care we offer";
const TEXT = "General dentistry for the whole family, from the first check-up to a full set of dentures.";
const SHOW: { id: string; src: string; pos?: string }[] = [
  { id: "check-up", src: "/photos/room-wide.jpg", pos: "50% 35%" },
  { id: "cleaning", src: "/photos/xray-desk.jpg" },
  { id: "fillings", src: "/photos/xray-held.jpg" },
  { id: "extractions", src: "/photos/chair-check.jpg" },
  { id: "root-canal", src: "/photos/model-tall.jpg", pos: "50% 30%" },
  { id: "whitening", src: "/photos/room-smile.jpg", pos: "50% 40%" },
  { id: "dentures", src: "/photos/family-xray.jpg" },
  { id: "children", src: "/photos/xray-tall.jpg" },
];
const STEP = 11; // degrees between cards on the rim

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const dial = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(2);
  const api = useRef<{ to: (i: number) => void } | null>(null);
  const items = SHOW.map((s) => ({ ...s, t: TREATMENTS.find((t) => t.id === s.id)! })).filter((s) => s.t);
  const n = items.length;
  const t = items[on].t;

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    gsap.from(dial.current, { rotate: 40, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 65%", once: true } });
  });

  useEffect(() => {
    const el = dial.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let a = -2 * STEP, v = 0, target: number | null = -2 * STEP, drag = false, lastX = 0, moved = 0, raf = 0, cur = 2;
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
    const loop = () => {
      if (!drag) {
        if (target !== null) { a += (target - a) * (still ? 1 : 0.14); if (Math.abs(target - a) < 0.02) { a = target; target = null; } }
        else { a += v; v *= 0.92; if (Math.abs(v) < 0.05) { v = 0; target = Math.round(a / STEP) * STEP; } }
        a = Math.max(-(n - 1) * STEP - 6, Math.min(6, a));
      }
      layout();
      raf = requestAnimationFrame(loop);
    };
    const down = (e: PointerEvent) => { drag = true; target = null; lastX = e.clientX; moved = 0; v = 0; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; const d = (dx / el.clientWidth) * 60; a += d; v = still ? 0 : d; moved += Math.abs(dx); };
    const up = () => { if (!drag) return; drag = false; if (still || Math.abs(v) < 0.3) target = Math.round(a / STEP) * STEP; };
    const click = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
    api.current = { to: (i) => { target = -Math.max(0, Math.min(n - 1, i)) * STEP; v = 0; } };

    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("click", click, true);
    window.addEventListener("resize", layout);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("click", click, true); window.removeEventListener("resize", layout); };
  }, [n]);

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-hidden py-section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="services-h" className="text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.04em]">
            <SplitWords>{TITLE}</SplitWords>
          </h2>
          <p data-up className="max-w-sm text-[18px] text-muted">{TEXT}</p>
        </div>
      </div>

      <div
        ref={dial}
        tabIndex={0}
        aria-label="Treatments on a dial, drag or use the arrow keys"
        onKeyDown={(e) => { if (e.key === "ArrowRight") api.current?.to(on + 1); if (e.key === "ArrowLeft") api.current?.to(on - 1); }}
        className="relative mt-14 h-[24rem] cursor-grab touch-pan-y select-none outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-brand sm:h-[28rem]"
      >
        {items.map((s, i) => (
          <button key={s.id} type="button" data-card tabIndex={-1} aria-hidden={i !== on} onClick={() => api.current?.to(i)} className="absolute left-1/2 top-0 aspect-[3/4] w-[min(56vw,15rem)] origin-[50%_50%] overflow-hidden rounded-media will-change-transform">
            <Image src={s.src} alt="" fill sizes="15rem" draggable={false} className="pointer-events-none object-cover" style={{ objectPosition: s.pos ?? "50% 40%" }} />
          </button>
        ))}
      </div>

      <div className="wrap -mt-4 text-center" aria-live="polite">
        <p className="f-head text-[clamp(1.5rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.04em] text-brand tnum">{t.time.replace(" minutes", " min")}</p>
        <h3 className="mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] leading-[1.02] tracking-[-0.03em]">{t.name}</h3>
        <p className="mx-auto mt-3 max-w-md text-[17px] text-muted">{t.short}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => api.current?.to(on - 1)} aria-label="Previous treatment" className="grid size-12 place-items-center rounded-full bg-surface text-[20px]">←</button>
          <Link href={`/clock#${t.id}`} className="px-3 text-[17px] font-semibold underline decoration-accent decoration-2 underline-offset-[6px]">How long, and why</Link>
          <button type="button" onClick={() => api.current?.to(on + 1)} aria-label="Next treatment" className="grid size-12 place-items-center rounded-full bg-foreground text-[20px] text-white">→</button>
        </div>
        <div className="mt-10">
          <Button href="/clock" variant="ghost">All treatments</Button>
        </div>
      </div>
    </section>
  );
}
