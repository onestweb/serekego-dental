"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   A clock hand sweeps round the picture and leaves the after behind
   it. Scroll or slide to turn the hand. Drawn illustrations, not
   patients (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import { CASES } from "@/lib/samples";

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="py-section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <h2 id="ba-h" className="text-[clamp(2.3rem,5vw,4.6rem)] leading-[1] tracking-[-0.04em]">
            Before and after
          </h2>
          <ul className="flex flex-wrap gap-2 lg:justify-end">
            {CASES.map((c, i) => (
              <li key={c.id}>
                <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`min-h-12 rounded-control px-5 text-[16px] font-semibold transition-colors duration-300 ${i === on ? "bg-foreground text-white" : "bg-surface text-foreground hover:bg-surface-hover"}`}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Compare key={CASES[on].id} item={CASES[on]} reveal="sweep" rest={62} tag="!hidden" className="mt-10 aspect-[4/3] rounded-[22px] sm:aspect-[2/1]" sizes="100vw" />
        <div className="mt-6 flex flex-wrap justify-between gap-x-10 gap-y-2">
          <p className="max-w-xl text-[18px] leading-[1.55]">{CASES[on].text} Slide across to turn the hand.</p>
          <p className="text-[14px] text-muted">Sample illustration, not a patient.</p>
        </div>
      </div>
    </section>
  );
}
