/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   Four tall photo panels in a row, each carrying one honest reason in
   large type over a dark scrim at its foot. On wide screens the panel
   under the pointer widens and the others narrow; on phones they stack
   as full-width photo cards. No icons: the photos carry it.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Why patients choose Serekego";
const TEXT = "Five-hour waits are what people remember about the dentist. We built the practice around never doing that to you.";
const REASONS = [
  { title: "Your own time", text: "You book a half-hour slot and keep it. No queue, no walking in and out.", src: "/photos/dentist-patient-light.jpg", alt: "A dentist treating a calm patient in a bright room", pos: "60% 40%" },
  { title: "One dentist, your whole visit", text: "The same dentist from the first question to the last check.", src: "/photos/dentist-loupes.jpg", alt: "A dentist wearing magnifying loupes while working", pos: "45% 40%" },
  { title: "A plan in plain words", text: "We explain what we found and what it costs before anything is done.", src: "/photos/hygienist-explaining.jpg", alt: "A dental assistant talking an older patient through her treatment", pos: "40% 40%" },
  { title: "Care that lasts", text: "Regular check-ups booked ahead, so small problems stay small.", src: "/photos/surgery-room-team.jpg", alt: "Two dental staff caring for a patient in a modern surgery", pos: "50% 50%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  return (
    <Reveal id="why" labelledBy="why-h" className="bg-surface py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHeading id="why-h" title={TITLE} text={TEXT} align="split" />
        <ul className="mt-14 flex flex-col gap-4 lg:h-[34rem] lg:flex-row">
          {REASONS.map((r) => (
            <li key={r.title} data-up className="group relative min-h-[26rem] overflow-hidden rounded-card lg:min-h-0 lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-site lg:hover:flex-[1.9]">
              <Photo src={r.src} alt={r.alt} position={r.pos} className="absolute inset-0 !rounded-none transition-transform duration-[1.2s] ease-site group-hover:scale-105" sizes="(min-width:1024px) 30vw, 100vw" reveal={false} />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3/4 bg-[linear-gradient(to_top,rgba(15,30,51,.92),rgba(15,30,51,0))]" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <h3 className="text-[clamp(1.6rem,2.2vw,2.1rem)]">{r.title}</h3>
                <p className="mt-3 max-w-xs text-[16px] text-white/85">{r.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
