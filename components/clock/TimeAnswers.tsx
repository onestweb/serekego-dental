"use client";

/* ==================================================================
   ANSWERS (book, clock and room-204 pages)
   ------------------------------------------------------------------
   <TimeAnswers id="..." title="..." items={[{ q, a }]} />

   Questions down the left in Sora, each led by the mark's quarter
   dial; choosing one turns its dial a quarter round and opens the
   answer in a navy panel on the right (in place on phones). Built for
   speed: one tap, one plain answer.
   ================================================================== */

import { useState } from "react";
import Reveal from "@/components/ui/reveal/Reveal";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function TimeAnswers({ id, title, items }: Props) {
  const [i, setI] = useState(0);
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="bg-surface py-section">
      <div className="wrap">
        <h2 id={`${id}-h`} className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          {title}
        </h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <ul data-up className="grid content-start gap-1">
            {items.map((x, n) => (
              <li key={x.q}>
                <button type="button" aria-expanded={n === i} onClick={() => setI(n)} className={`flex min-h-14 w-full items-center gap-4 rounded-[16px] px-4 py-3 text-left text-[clamp(1.05rem,1.6vw,1.25rem)] font-semibold transition-colors ${n === i ? "bg-white" : "hover:bg-white/60"}`}>
                  <span aria-hidden="true" /* taste-skill-ignore: hard-edged quarter clock dot from the mark */ className="size-6 shrink-0 rounded-full transition-transform duration-500 ease-site" style={{ background: "conic-gradient(var(--accent) 0 25%, var(--brand-light) 0)", transform: `rotate(${n === i ? 90 : 0}deg)` }} />
                  {x.q}
                </button>
                <p className={`grid transition-[grid-template-rows] duration-500 lg:hidden ${n === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <span className="overflow-hidden">
                    <span className="block px-4 pb-5 pl-14 pt-1 text-[17px]">{x.a}</span>
                  </span>
                </p>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block" aria-live="polite">
            <div className="sticky top-28 rounded-[24px] bg-header-background p-10 text-white">
              <p key={i} className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-medium leading-[1.35] [animation:ask-in_.45s_var(--motion-ease)]">
                {items[i].a}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
