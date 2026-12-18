"use client";

/* ==================================================================
   OPERATING HOURS (contact page)
   ------------------------------------------------------------------
   <Hours />  id="hours"

   The week as seven large rows, today highlighted in brand blue with
   the live "open now" line, beside a photo. Public holidays sit under
   the list. Hours come from SITE.hours (CONFIRM: demo hours).
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

export default function Hours() {
  const open = useOpenState();
  return (
    <Reveal id="hours" labelledBy="hours-h" className="py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <SectionHeading id="hours-h" title="Opening hours" text={open?.line} />
          <ul className="mt-10 grid gap-2 tnum">
            {WEEK.map((d, i) => (
              <li data-up key={d.day} className={`flex items-baseline justify-between rounded-2xl px-5 py-4 text-[clamp(1.1rem,1.6vw,1.35rem)] ${open?.today === i ? "bg-brand text-white" : "bg-surface"}`}>
                <span className="font-semibold">{d.day}</span>
                <span>{d.closed ? "Closed" : `${d.open} to ${d.close}`}</span>
              </li>
            ))}
          </ul>
          <p data-up className="mt-6 text-[17px] text-muted">
            {SITE.holidays}
          </p>
        </div>
        <Photo src="/photos/surgery-room-team.jpg" alt="The treatment room ready for the next patient" className="aspect-[4/5] lg:aspect-auto lg:h-full" />
      </div>
    </Reveal>
  );
}
