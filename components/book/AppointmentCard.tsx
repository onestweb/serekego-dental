"use client";

/* ==================================================================
   YOUR APPOINTMENT CARD  (/book)
   ------------------------------------------------------------------
   <AppointmentCard />  id="your-card"

   A card on a lanyard (after Framer "Lanyard Pass"). The practice's
   appointment card hangs from a strap at the top of the section and
   sways gently. Grab it and throw it: it swings on its strap with
   real weight and settles back. When a time is picked in the diary
   above, the card fills in with that day and time, so you can see
   your appointment before you send the request. Arrow keys nudge it.
   Reduced motion: it hangs still.

   Sections in this file:
     1. SECTION
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. SECTION
   ================================================================== */
export default function AppointmentCard() {
  const stage = useRef<HTMLDivElement | null>(null);
  const card = useRef<HTMLDivElement | null>(null);
  const rope = useRef<SVGLineElement | null>(null);
  const kick = useRef<(dx: number) => void>(() => {});
  const [slot, setSlot] = useState<{ day: string; time: string } | null>(null);

  useEffect(() => {
    const f = (e: Event) => setSlot((e as CustomEvent).detail);
    window.addEventListener("slot-pick", f);
    return () => window.removeEventListener("slot-pick", f);
  }, []);

  useEffect(() => {
    const st = stage.current, c = card.current, r = rope.current;
    if (!st || !c || !r) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = st.clientWidth, L = Math.min(240, st.clientHeight * 0.38);
    const A = { x: W / 2, y: 0 };
    const p = { x: A.x + 40, y: L }, v = { x: 0, y: 0 };
    let drag = false, raf = 0, last = { x: 0, y: 0 }, grab = { x: 0, y: 0 };

    const place = () => {
      const ang = Math.atan2(p.x - A.x, p.y - A.y);
      r.setAttribute("x1", String(A.x)); r.setAttribute("y1", String(A.y));
      r.setAttribute("x2", String(p.x)); r.setAttribute("y2", String(p.y));
      c.style.transform = `translate(${p.x - c.offsetWidth / 2}px, ${p.y}px) rotate(${(-ang * 180) / Math.PI}deg)`;
    };
    const step = () => {
      if (!drag) {
        v.y += 0.6; v.x *= 0.985; v.y *= 0.985;
        p.x += v.x; p.y += v.y;
      }
      const dx = p.x - A.x, dy = p.y - A.y, d = Math.hypot(dx, dy) || 1;
      if (d > L || !drag) {
        const nx = dx / d, ny = dy / d;
        const len = drag ? Math.min(d, L * 1.25) : L;
        p.x = A.x + nx * len; p.y = A.y + ny * len;
        const radial = v.x * nx + v.y * ny; v.x -= radial * nx; v.y -= radial * ny;
      }
      place();
      raf = requestAnimationFrame(step);
    };
    const down = (e: PointerEvent) => { drag = true; c.setPointerCapture(e.pointerId); const b = st.getBoundingClientRect(); grab = { x: e.clientX - b.left - p.x, y: e.clientY - b.top - p.y }; last = { x: e.clientX, y: e.clientY }; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const b = st.getBoundingClientRect();
      p.x = e.clientX - b.left - grab.x; p.y = Math.max(20, e.clientY - b.top - grab.y);
      v.x = (e.clientX - last.x) * 0.9; v.y = (e.clientY - last.y) * 0.9; last = { x: e.clientX, y: e.clientY };
    };
    const up = () => (drag = false);
    const resize = () => { W = st.clientWidth; A.x = W / 2; L = Math.min(240, st.clientHeight * 0.38); };
    kick.current = (dx) => { v.x += dx; };

    resize(); p.x = A.x + (still ? 0 : 60); p.y = L; place();
    if (still) return;
    c.addEventListener("pointerdown", down); c.addEventListener("pointermove", move); c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(raf); c.removeEventListener("pointerdown", down); c.removeEventListener("pointermove", move); c.removeEventListener("pointerup", up); c.removeEventListener("pointercancel", up); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="your-card" aria-labelledby="card-h" className="overflow-hidden bg-header-background text-white">
      <div className="wrap grid items-center gap-6 pt-[clamp(4rem,8vw,6rem)] md:grid-cols-[0.8fr_1.2fr]">
        <div className="md:pb-24">
          <h2 id="card-h" className="text-[clamp(2.2rem,4.6vw,4rem)] leading-[1] tracking-[-0.04em]">Your appointment card</h2>
          <p className="mt-4 max-w-sm text-[18px] text-white/80">Pick a time in the diary and it appears on your card. Grab the card and give it a swing.</p>
          <p className="mt-6 text-[17px] text-white/80" aria-live="polite">
            {slot ? `On your card: ${slot.day} at ${slot.time}. Reception still confirms it on WhatsApp.` : "No time picked yet."}
          </p>
        </div>

        <div ref={stage} className="relative h-[34rem]" onKeyDown={(e) => { if (e.key === "ArrowLeft") kick.current(-8); if (e.key === "ArrowRight") kick.current(8); }}>
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible">
            <line ref={rope} stroke="#4cb98a" strokeWidth="14" strokeLinecap="round" />
          </svg>
          <div ref={card} tabIndex={0} aria-label={slot ? `Appointment card: ${slot.day} at ${slot.time}` : "Appointment card, no time picked yet"} className="absolute left-0 top-0 w-[min(17rem,70vw)] origin-[50%_0] cursor-grab touch-none select-none outline-none will-change-transform active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-accent">
            <div className="mx-auto h-6 w-10 rounded-b-[8px] bg-[#c9d3df]" />
            <div /* taste-skill-ignore: the card hangs in the air */ className="rounded-[22px] bg-white p-6 text-foreground shadow-[0_40px_60px_-30px_rgba(0,0,0,.7)]">
              <p className="text-[15px] font-semibold text-brand">{SITE.name}</p>
              <p className="mt-1 text-[14px] text-muted">Room 204, Medicyn Forum</p>
              <div className="mt-8 rounded-[14px] bg-surface p-4">
                <p className="text-[14px] text-muted">Your time</p>
                <p className="mt-1 text-[26px] font-semibold leading-tight tracking-[-0.02em]">{slot ? slot.time : "--:--"}</p>
                <p className="text-[16px]">{slot ? slot.day : "Pick a slot above"}</p>
              </div>
              <p className="mt-6 text-[14px] text-muted">{SITE.phone.display}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
