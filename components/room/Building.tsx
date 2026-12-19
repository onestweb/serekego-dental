"use client";

/* ==================================================================
   UP TO ROOM 204 (room-204 page)
   ------------------------------------------------------------------
   <Building />  id="getting-there"

   The practice is upstairs in an office building, so this section
   draws the Medicyn Forum as a simple elevation: three floors, the
   street door, the lift and stairs, and a row of rooms on the second
   floor with 204 in blue. As the visitor scrolls through the four
   steps on the right, a mint dot walks the route on the drawing: in
   from Bok Street, to the lift, up two floors, along the corridor to
   204, which lights up. On phones the drawing stays at the top of the
   section while the steps scroll under it.

   TO CONFIRM: that Room 204 is on the second floor, and the lift and
   stairs positions; the drawing is a diagram, not a plan.
   ================================================================== */

import { useRef, useState, type CSSProperties } from "react";
import { ScrollTrigger, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const STEPS = [
  { t: "In from Bok Street", d: "Medicyn Forum is at 52 Bok Street in the centre of Welkom. Walk in at the main door.", at: [62, 262] },
  { t: "To the lift or stairs", d: "Straight ahead in the lobby. Take whichever you're comfortable with.", at: [150, 262] },
  { t: "Up to the second floor", d: "Room numbers on the second floor start with 2.", at: [150, 92] },
  { t: "Along to Room 204", d: "Follow the corridor. Serekego Dental is the door marked 204; come in and say your name at reception.", at: [318, 92] },
];
const ROOMS = [
  { n: "201", x: 190 },
  { n: "202", x: 238 },
  { n: "203", x: 286 },
  { n: "204", x: 334 },
  { n: "205", x: 382 },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Building() {
  const ref = useRef<HTMLElement | null>(null);
  const [s, setS] = useState(0);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-step]").forEach((el, i) => ScrollTrigger.create({ trigger: el, start: "top 60%", end: "bottom 60%", onToggle: (st) => st.isActive && setS(i) }));
  });
  const [x, y] = STEPS[s].at;

  return (
    <section ref={ref} id="getting-there" aria-labelledby="build-h" className="py-section">
      <div className="wrap">
        <h2 id="build-h" className="max-w-2xl text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          Up to Room 204
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="sticky top-20 z-10 self-start rounded-[24px] bg-surface p-4 sm:p-8 lg:top-28">
            <svg viewBox="0 0 440 320" className="w-full" role="img" aria-label={`Diagram of the Medicyn Forum building. Step ${s + 1} of 4: ${STEPS[s].t}.`}>
              <rect x="20" y="30" width="400" height="260" rx="10" fill="#fff" />
              {[110, 200].map((fy) => (
                <rect key={fy} x="20" y={fy} width="400" height="6" fill="var(--brand-light)" />
              ))}
              <text x="32" y="62" className="fill-muted text-[13px] font-semibold">Floor 2</text>
              <text x="32" y="152" className="fill-muted text-[13px] font-semibold">Floor 1</text>
              <text x="32" y="242" className="fill-muted text-[13px] font-semibold">Ground</text>
              <rect x="134" y="40" width="32" height="248" rx="6" fill="var(--brand-light)" />
              <text x="150" y="190" textAnchor="middle" className="fill-brand text-[11px] font-semibold" transform="rotate(-90 150 190)">Lift and stairs</text>
              {ROOMS.map((r) => (
                <g key={r.n}>
                  <rect x={r.x - 20} y="48" width="40" height="56" rx="6" fill={r.n === "204" && s === 3 ? "var(--brand)" : "var(--surface)"} className="transition-colors duration-700" />
                  <text x={r.x} y="82" textAnchor="middle" className={`text-[13px] font-semibold transition-colors duration-700 ${r.n === "204" && s === 3 ? "fill-white" : "fill-foreground"}`}>
                    {r.n}
                  </text>
                </g>
              ))}
              <rect x="40" y="238" width="44" height="52" rx="6" fill="var(--brand)" />
              <text x="62" y="306" textAnchor="middle" className="fill-foreground text-[12px] font-semibold">Bok Street door</text>
              <path d="M62 262 H150 V92 H318" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="5 7" strokeLinecap="round" opacity=".55" />
              <circle cx={x} cy={y} r="11" fill="var(--accent)" stroke="#fff" strokeWidth="4" className="transition-[cx,cy] duration-[1100ms] ease-[cubic-bezier(.65,0,.35,1)]" style={{ cx: x, cy: y } as CSSProperties} />
            </svg>
          </div>
          <ol className="grid gap-[clamp(3rem,10vh,6rem)] lg:py-[10vh]">
            {STEPS.map((st, i) => (
              <li key={st.t} data-step className={`transition-opacity duration-500 ${i === s ? "opacity-100" : "opacity-40"}`}>
                <h3 className="text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold tracking-[-0.03em]">{st.t}</h3>
                <p className="mt-3 max-w-md text-[18px]">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
