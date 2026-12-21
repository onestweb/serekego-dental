/* ==================================================================
   TREATMENT FACTS (Treatments page)
   ------------------------------------------------------------------
   <TreatmentFacts t={treatment} />
   <TreatmentFacts t={treatment} tone="dark" className="..." />

   The three questions every treatment answers after "what is it?":
   why it might be recommended, what generally happens, and what to
   ask at the consultation. The words live in lib/content.ts.
   ================================================================== */

import type { Treatment } from "@/lib/content";

type Props = { t: Treatment; tone?: "light" | "dark"; className?: string };

export default function TreatmentFacts({ t, tone = "light", className = "" }: Props) {
  const rows = [
    { q: "Why might it be recommended?", a: t.why },
    { q: "What generally happens?", a: t.happens },
    { q: "What to ask", a: t.ask },
  ];
  return (
    <dl className={`grid gap-5 ${className}`}>
      {rows.map((r) => (
        <div key={r.q}>
          <dt className={`text-[16px] font-semibold ${tone === "dark" ? "text-white" : "text-foreground"}`}>{r.q}</dt>
          <dd className={`mt-1 max-w-prose text-[17px] leading-[1.6] ${tone === "dark" ? "text-white/80" : "text-muted"}`}>{r.a}</dd>
        </div>
      ))}
    </dl>
  );
}
