/* ==================================================================
   TREATMENT GROUP (treatments page, one per kind of care)
   ------------------------------------------------------------------
   <TreatmentGroup group="general" photo={...} flip tone="surface" />

   A large photo on one side (left or right, alternating down the
   page) and the group's treatments on the other: each one a block
   with its name, what it involves and how long it takes, anchored by
   its id so the home page can link straight to it (/treatments#fillings).

   TO CONFIRM: treatments marked `confirm` in lib/content.ts are the
   usual ones for a general practice, shown for the demo.
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { GROUPS, TREATMENTS, type Treatment } from "@/lib/content";

type Props = { group: Treatment["group"]; photo: { src: string; alt: string; pos?: string }; flip?: boolean; tone?: "white" | "surface" };

export default function TreatmentGroup({ group, photo, flip = false, tone = "white" }: Props) {
  const g = GROUPS.find((x) => x.id === group)!;
  const items = TREATMENTS.filter((t) => t.group === group);
  return (
    <Reveal id={group} labelledBy={`${group}-h`} className={`py-[clamp(4.5rem,10vw,8.5rem)] ${tone === "surface" ? "bg-surface" : ""}`}>
      <div className={`wrap grid gap-12 lg:grid-cols-2 lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <Photo src={photo.src} alt={photo.alt} position={photo.pos} className="aspect-[4/5] lg:sticky lg:top-28 lg:self-start" />
        <div className="lg:py-6">
          <SectionHeading id={`${group}-h`} title={g.name} text={g.intro} />
          <div className="mt-10 grid gap-4">
            {items.map((t) => (
              <article id={t.id} data-up key={t.id} className={`scroll-mt-28 rounded-card p-7 ${tone === "surface" ? "bg-white" : "bg-surface"}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-[clamp(1.5rem,2.2vw,1.9rem)]">{t.name}</h3>
                  <p className="text-[15px] font-medium text-brand tnum">{t.time}</p>
                </div>
                <p className="mt-3 text-[17px]">{t.long}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
