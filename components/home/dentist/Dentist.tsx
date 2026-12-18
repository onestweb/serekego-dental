/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   A wide photo of the surgery with the dentist's card sitting over its
   lower corner: name, qualification and a short biography.

   TO CONFIRM: the dentist's full name, qualifications, years in
   practice and a real portrait. The photo is the treatment room, not
   a person, so no stranger is ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ROOM = { src: "/photos/surgery-room-team.jpg", alt: "The treatment room: a dental chair, overhead light and instruments" };
const BIO = [
  "Dr Serekego looks after patients of every age at the Medicyn Forum, from children's first check-ups to fillings, extractions and dentures.", // CONFIRM
  "Patients are seen at their booked time, with room in every appointment to ask questions.",
];
const FOCUS = ["General dentistry", "Family and children's care", "Extractions and fillings"]; // CONFIRM

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  return (
    <Reveal id="dentist" labelledBy="dentist-h" className="pb-[clamp(5rem,12vw,10rem)]">
      <div className="wrap relative">
        <Photo {...ROOM} className="aspect-[4/5] sm:aspect-[16/9]" sizes="100vw" />
        <div className="relative -mt-24 ml-4 mr-4 rounded-card bg-white p-7 sm:absolute sm:bottom-10 sm:left-[calc(var(--gutter)+2.5rem)] sm:m-0 sm:max-w-lg sm:p-10">
          <h2 id="dentist-h" className="text-[clamp(2.2rem,4vw,3.4rem)]">
            <SplitWords>{SITE.dentist.name}</SplitWords>
          </h2>
          <p data-up className="mt-1 font-semibold text-brand">
            {SITE.dentist.title}
          </p>
          {BIO.map((b) => (
            <p data-up key={b.slice(0, 16)} className="mt-4 text-[17px]">
              {b}
            </p>
          ))}
          <ul data-up className="mt-6 flex flex-wrap gap-2">
            {FOCUS.map((f) => (
              <li key={f} className="rounded-control bg-surface px-4 py-2 text-[14px] font-medium">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  );
}
