"use client";

/* ==================================================================
   LOCATION AND CONTACT (home preview, and "Find us" on /contact)
   ------------------------------------------------------------------
   <Visit />                 id="visit", home page preview
   <Visit id="find-us" full />   contact page, adds the landmark line

   The map takes most of the width; beside it a card with the address,
   phone, email, the week's hours with today highlighted and a live
   "open now" line, and buttons for directions and calling.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Button from "@/components/buttons/Button";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Find the practice";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Visit({ id = "visit", full = false }: { id?: string; full?: boolean }) {
  const open = useOpenState();
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHeading id={`${id}-h`} title={TITLE} text={full ? SITE.landmark + "." : undefined} />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div data-img className="min-h-[24rem] overflow-hidden rounded-media bg-surface">
            <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="h-full min-h-[24rem] w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div data-up className="flex flex-col rounded-card bg-surface p-7 sm:p-9">
            <p className="text-[19px] font-semibold">{SITE.street}</p>
            <p className="text-[17px]">
              {SITE.streetLine2}, {SITE.town}
            </p>
            {open && (
              <p className="mt-5 flex items-center gap-2 text-[16px] font-medium">
                <span className={`size-2.5 rounded-full ${open.open ? "bg-accent" : "bg-muted"}`} aria-hidden="true" />
                {open.line}
              </p>
            )}
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[16px] tnum">
              {WEEK.map((d, i) => (
                <div key={d.day} className={`contents ${open?.today === i ? "font-semibold text-brand" : ""}`}>
                  <dt>{d.day}</dt>
                  <dd>{d.closed ? "Closed" : `${d.open} to ${d.close}`}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[16px]">
              <a href={`tel:${SITE.phone.tel}`} className="font-semibold underline decoration-accent decoration-2 underline-offset-4">
                {SITE.phone.display}
              </a>
              <br />
              <a href={`mailto:${SITE.email}`} className="underline decoration-accent decoration-2 underline-offset-4">
                {SITE.email}
              </a>
            </p>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <Button href={SITE.maps} external>
                Get directions
              </Button>
              <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>
                Call
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
