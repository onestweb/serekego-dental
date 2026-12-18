/* ==================================================================
   LOGO (Serekego Dental)
   ------------------------------------------------------------------
   <Mark className="size-10" />          the clock-tooth mark alone
   <Logo tone="dark" />                  "Serekeg" + the mark as its o

   Drawn from the brand kit: a clinic-blue circle (Welkom, the Circle
   City, and a clock face), a mint sweep for time that is booked, and
   a tooth at the centre. The final o of Serekego is the mark.
   ================================================================== */

const TOOTH =
  "M30 28 C30 16 44 12 52 18 C56 21 64 21 68 18 C76 12 90 16 90 28 C90 44 84 54 82 70 C80 86 78 104 70 104 C62 104 64 80 60 80 C56 80 58 104 50 104 C42 104 40 86 38 70 C36 54 30 44 30 28 Z";

export function Mark({ className = "", line = "var(--brand)", sweep = "var(--accent)", title }: { className?: string; line?: string; sweep?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <circle cx="60" cy="60" r="52" fill="none" stroke={line} strokeWidth="6" />
      <path d="M60 8 A52 52 0 0 1 112 60" fill="none" stroke={sweep} strokeWidth="12" strokeLinecap="round" />
      <g transform="translate(33 32) scale(.45)">
        <path d={TOOTH} fill="none" stroke={line} strokeWidth="13" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--brand)" : "#ffffff";
  return (
    <span className={`f-head inline-flex items-center font-semibold tracking-[-0.03em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Serekego Dental</span>
      <span aria-hidden="true">Serekeg</span>
      <Mark className="ml-[0.06em] h-[0.78em] w-[0.78em] translate-y-[0.04em]" line={ink} />
    </span>
  );
}
