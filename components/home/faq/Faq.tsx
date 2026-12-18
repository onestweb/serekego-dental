/* ==================================================================
   FAQ (home, treatments and contact pages)
   ------------------------------------------------------------------
   <Faq id="faq" title="Questions patients ask" items={HOME_FAQ} photo={...} />
   Props: id, title, items ({ q, a }[]), photo ({ src, alt, pos? }),
   tone ("white" = the dark navy version | "surface" = pale blue),
   flip (photo on the right).

   No boxes. On the dark navy, the questions are set large and open in
   place; each carries a small clock hand that swings round a quarter
   turn and turns green when its answer is open. Beside them the
   heading and a round photo (a clock face of the practice) stay put
   while you read.
   Native <details>, so it works without JavaScript and with a keyboard.
   Client reference: kopp services "Estrela Studio" (rows that open to
   reveal more), Lazman Studio editorial lists.
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";

type Props = { id: string; title: string; items: { q: string; a: string }[]; photo: { src: string; alt: string; pos?: string }; tone?: "white" | "surface"; flip?: boolean };

export default function Faq({ id, title, items, photo, tone = "white", flip = false }: Props) {
  const dark = tone === "white";
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className={`py-[clamp(5rem,12vw,10rem)] ${dark ? "bg-header-background text-white" : "bg-surface"}`}>
      <div className={`wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-h`} className="text-[clamp(2.6rem,5vw,4.6rem)] leading-[0.98] tracking-[-0.04em]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <div className="relative mt-10 hidden aspect-square w-[min(100%,22rem)] lg:block">
            <Photo src={photo.src} alt={photo.alt} position={photo.pos} rounded={false} className="size-full rounded-full" sizes="22rem" />
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-4 size-[calc(100%+2rem)] -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="48" fill="none" stroke={dark ? "rgba(255,255,255,.22)" : "rgba(35,100,170,.25)"} strokeWidth="0.6" strokeDasharray="0.6 3.55" />
              <circle cx="50" cy="50" r="48" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="301.6" strokeDashoffset="226" />
            </svg>
          </div>
        </div>

        <div>
          {items.map((f) => (
            <details data-up key={f.q} className="group py-[clamp(1rem,2vw,1.5rem)]">
              <summary className="flex cursor-pointer list-none items-start gap-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className={`relative mt-1.5 size-9 shrink-0 rounded-full transition-colors duration-500 ${dark ? "bg-white/10 group-open:bg-accent" : "bg-white group-open:bg-accent"}`}>
                  <span className="absolute left-1/2 top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current" />
                  <span className="absolute bottom-1/2 left-1/2 h-3 w-0.5 origin-bottom -translate-x-1/2 rounded bg-current transition-transform duration-700 ease-site group-open:rotate-90 group-hover:rotate-45" />
                </span>
                <span className={`text-[clamp(1.4rem,2.4vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.02em] transition-[transform,color] duration-500 ease-site group-hover:translate-x-1.5 ${dark ? "group-open:text-[#8fe0bb]" : "group-open:text-brand"}`}>{f.q}</span>
              </summary>
              <p className={`max-w-2xl pl-14 pt-3 text-[18px] leading-[1.6] ${dark ? "text-white/80" : "text-muted"}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
