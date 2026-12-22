"use client";

/* ==================================================================
   BEFORE AND AFTER (the working part; each site draws its own frame)
   ------------------------------------------------------------------
   <Compare item={CASES[0]} className="aspect-[13/7]" />

   Two photos on top of each other with a divider that starts in the
   middle. Drag it (or press anywhere) and it follows the finger. The
   first time it comes into view it nudges a little to show that it
   moves. The control is a real range input, so arrow keys, touch and
   screen readers all work.
   ================================================================== */

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import type { Case } from "@/lib/samples";

type Props = {
  item: Case;
  className?: string;
  /** Extra classes for the Before and After labels. */
  tag?: string;
  sizes?: string;
};

export default function Compare({ item, className = "", tag = "top-3", sizes = "(min-width:1024px) 70vw, 100vw" }: Props) {
  const box = useRef<HTMLDivElement | null>(null);
  const range = useRef<HTMLInputElement | null>(null);
  const nudge = useRef<gsap.core.Timeline | null>(null);

  const show = (x: number) => box.current?.style.setProperty("--x", `${x}%`);
  const hold = () => nudge.current?.kill();

  useGsap(box, (root) => {
    const v = { x: 50 };
    const move = () => {
      show(v.x);
      if (range.current) range.current.value = String(v.x);
    };
    nudge.current = gsap
      .timeline({ defaults: { ease: "power2.inOut", onUpdate: move }, scrollTrigger: { trigger: root, start: "center 80%", once: true } })
      .to(v, { x: 38, duration: 0.7 })
      .to(v, { x: 60, duration: 0.9 })
      .to(v, { x: 50, duration: 0.7 });
  });

  return (
    <div ref={box} className={`relative isolate w-full select-none overflow-hidden bg-foreground has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-brand ${className}`} style={{ "--x": "50%" } as CSSProperties}>
      <Image src={`/samples/${item.id}-before.webp`} alt={item.before} fill sizes={sizes} className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={{ clipPath: "inset(0 0 0 var(--x))" }}>
        <Image src={`/samples/${item.id}-after.webp`} alt={item.after} fill sizes={sizes} className="object-cover" draggable={false} />
      </div>

      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: "var(--x)" }} />
      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-foreground shadow-[0_6px_24px_rgb(0_0_0/0.35)]" style={{ left: "var(--x)" }}>
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </span>

      <span aria-hidden="true" className={`pointer-events-none absolute left-3 rounded-control bg-white px-3 py-1 text-[14px] font-semibold text-foreground ${tag}`}>
        Before
      </span>
      <span aria-hidden="true" className={`pointer-events-none absolute right-3 rounded-control bg-brand px-3 py-1 text-[14px] font-semibold text-white ${tag}`}>
        After
      </span>

      <input
        ref={range}
        type="range"
        min={0}
        max={100}
        step="any"
        defaultValue={50}
        onPointerDown={hold}
        onKeyDown={hold}
        onChange={(e) => show(Number(e.target.value))}
        aria-label={`${item.name}: compare before and after`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
