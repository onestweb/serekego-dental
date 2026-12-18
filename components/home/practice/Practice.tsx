/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  after the hero, id="practice" (nav: About the practice)

   An editorial split: a tall treatment photo on the left with a
   second, smaller photo overlapping its corner, and on the right what
   the practice is about, how it cares for patients, where it is and
   who it serves, with a link to the treatments page.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "A dental practice that runs on time";
const PARAS = [
  `${SITE.name} is a general dental practice in the Medicyn Forum on Bok Street, in the middle of Welkom. Families, students and people working in town come to us for check-ups, fillings, extractions and everything in between.`,
  "Our approach is simple: every patient gets their own time. You choose it, we hold it, and the dentist sees you when you arrive, with time to explain what we find and what it costs before anything is done.",
];
const MAIN = { src: "/photos/microscope-treatment.jpg", alt: "A dentist examining a patient's teeth through a dental microscope" };
const SMALL = { src: "/photos/dentist-patient-light-sm.jpg", alt: "A patient relaxed in the dental chair while the dentist adjusts the light" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  return (
    <Reveal id="practice" labelledBy="practice-h" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="relative pb-16 pr-10 sm:pr-24">
          <Photo {...MAIN} className="aspect-[4/5]" position="50% 30%" />
          <Photo {...SMALL} className="absolute bottom-0 right-0 aspect-square w-[46%] ring-8 ring-white" sizes="30vw" />
        </div>
        <div>
          <SectionHeading id="practice-h" title={TITLE} />
          {PARAS.map((p) => (
            <p data-up key={p.slice(0, 20)} className="mt-6 max-w-xl text-[18px] leading-relaxed">
              {p}
            </p>
          ))}
          <div data-up className="mt-10 flex flex-wrap gap-3">
            <Button href="/treatments">See our treatments</Button>
            <Button href="/#visit" variant="ghost">
              Find us
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
