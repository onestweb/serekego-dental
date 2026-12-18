/* ==================================================================
   FAQ (home, treatments and contact pages)
   ------------------------------------------------------------------
   <Faq id="faq" title="Questions patients ask" items={HOME_FAQ} photo={...} />
   Props: id, title, items ({ q, a }[]), photo ({ src, alt, pos? }),
   tone ("white" | "surface").

   A tall photo on one side and the questions on the other. Each
   question opens in place (native <details>, so it works without
   JavaScript and with a keyboard). The open answer gets a mint tick.
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";

type Props = { id: string; title: string; items: { q: string; a: string }[]; photo: { src: string; alt: string; pos?: string }; tone?: "white" | "surface"; flip?: boolean };

export default function Faq({ id, title, items, photo, tone = "white", flip = false }: Props) {
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className={`py-[clamp(5rem,12vw,10rem)] ${tone === "surface" ? "bg-surface" : ""}`}>
      <div className={`wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Photo src={photo.src} alt={photo.alt} position={photo.pos} className="aspect-[4/5] lg:sticky lg:top-28 lg:self-start" />
        <div>
          <SectionHeading id={`${id}-h`} title={title} />
          <div className="mt-10 grid gap-3">
            {items.map((f) => (
              <details data-up key={f.q} className={`group rounded-card px-6 py-1 transition-colors ${tone === "surface" ? "bg-white" : "bg-surface"} open:bg-brand open:text-white`}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[19px] font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="relative size-7 shrink-0 rounded-full border-2 border-current transition-transform duration-500 ease-site group-open:rotate-90">
                    <span className="absolute left-1/2 top-[5px] h-2 w-0.5 -translate-x-1/2 rounded bg-current" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-[17px] text-white/90">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
