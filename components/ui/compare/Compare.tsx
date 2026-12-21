"use client";

/* ==================================================================
   BEFORE AND AFTER (the working part; each site draws its own frame)
   ------------------------------------------------------------------
   <Compare item={CASES[0]} reveal="wipe" className="aspect-[13/7]" />

   Two pictures on top of each other. --p (0% to 100%, --n without the unit) says how much of "after" picture shows, and `reveal` says in what shape:
     wipe    a straight edge that moves across
     slash   a slanted edge
     lens    a round lens that slides over the teeth
     arch    an arch that rises from the bottom
     slats   five upright slats that fill together
     sweep   a clock hand that sweeps round
   Scrolling moves it by itself until someone takes hold of it. The
   control is a real range input, so arrow keys and touch both work.
   ================================================================== */

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import { ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import type { Case } from "@/lib/samples";

export type Reveal = "wipe" | "slash" | "lens" | "arch" | "slats" | "sweep";

const SHAPE: Record<Reveal, CSSProperties> = {
  wipe: { clipPath: "inset(0 0 0 calc(100% - var(--p)))" },
  slash: { clipPath: "polygon(calc(114% - var(--p) * 1.28) 0, 130% 0, 130% 100%, calc(100% - var(--p) * 1.28) 100%)" },
  lens: { clipPath: "circle(27% at var(--p) 50%)" },
  arch: { clipPath: "ellipse(calc(var(--p) * 0.78) calc(var(--p) * 1.45) at 50% 100%)" },
  slats: { maskImage: "repeating-linear-gradient(90deg, #000 0 calc(var(--p) * 0.2), transparent calc(var(--p) * 0.2) 20%)", WebkitMaskImage: "repeating-linear-gradient(90deg, #000 0 calc(var(--p) * 0.2), transparent calc(var(--p) * 0.2) 20%)" },
  sweep: { maskImage: "conic-gradient(#000 var(--p), transparent var(--p))", WebkitMaskImage: "conic-gradient(#000 var(--p), transparent var(--p))" },
};
type Props = {
  item: Case;
  reveal: Reveal;
  className?: string;
  /** Where the scroll leaves it (0 to 100). */
  rest?: number;
  tag?: string;
  sizes?: string;
};

export default function Compare({ item, reveal, className = "", rest = 55, tag = "", sizes = "(min-width:1024px) 70vw, 100vw" }: Props) {
  const box = useRef<HTMLDivElement | null>(null);
  const range = useRef<HTMLInputElement | null>(null);
  const held = useRef(false);
  // the slider's position for an amount of "after", and back; the handle sits where the pointer is
  const toPos = (p: number) => (reveal === "slash" ? 107 - p * 1.28 : reveal === "wipe" ? 100 - p : p);
  const toAfter = (v: number) => (reveal === "slash" ? (107 - v) / 1.28 : reveal === "wipe" ? 100 - v : v);

  const show = (p: number) => {
    box.current?.style.setProperty("--p", `${p}%`);
    box.current?.style.setProperty("--n", String(p));
    if (range.current) range.current.value = String(Math.round(toPos(p)));
  };

  useGsap(box, (root) => {
    const from = reveal === "lens" ? 12 : 4;
    ScrollTrigger.create({
      trigger: root,
      start: "top 85%",
      end: "center 45%",
      scrub: true,
      onUpdate: (s) => {
        if (!held.current) show(from + (rest - from) * s.progress);
      },
    });
  });

  return (
    <div ref={box} className={`group/cmp relative isolate w-full select-none overflow-hidden bg-foreground has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-brand ${className}`} style={{ "--p": `${rest}%`, "--n": rest } as CSSProperties}>
      <Image src={`/samples/${item.id}-before.webp`} alt={item.before} fill sizes={sizes} className="object-cover" draggable={false} />
      <div className="absolute inset-0" style={SHAPE[reveal]}>
        <Image src={`/samples/${item.id}-after.webp`} alt={item.after} fill sizes={sizes} className="object-cover" draggable={false} />
      </div>

      {reveal === "wipe" && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: "calc(100% - var(--p))" }} />}
      {reveal === "slash" && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-white" style={{ clipPath: "polygon(calc(113.7% - var(--p) * 1.28) 0, calc(114.3% - var(--p) * 1.28) 0, calc(100.3% - var(--p) * 1.28) 100%, calc(99.7% - var(--p) * 1.28) 100%)" }} />
      )}
      {reveal === "sweep" && <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[150%] w-[3px] origin-top bg-white" style={{ transform: "translateX(-50%) rotate(calc(180deg + var(--n) * 3.6deg))" }} />}
      {(reveal === "wipe" || reveal === "slash") && (
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-control bg-white text-foreground" style={{ left: reveal === "wipe" ? "calc(100% - var(--p))" : "calc(107% - var(--p) * 1.28)" }}>
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      )}

      <span aria-hidden="true" className={`pointer-events-none absolute left-3 top-3 rounded-control bg-white px-3 py-1 text-[14px] font-semibold text-foreground ${tag}`}>
        Before
      </span>
      <span aria-hidden="true" className={`pointer-events-none absolute right-3 top-3 rounded-control bg-brand px-3 py-1 text-[14px] font-semibold text-white ${tag}`}>
        After
      </span>

      <input
        ref={range}
        type="range"
        min={0}
        max={100}
        defaultValue={Math.round(toPos(rest))}
        onPointerDown={() => (held.current = true)}
        onKeyDown={() => (held.current = true)}
        onChange={(e) => show(toAfter(Number(e.target.value)))}
        aria-label={`${item.name}: compare before and after`}
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
