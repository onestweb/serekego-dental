/* ==================================================================
   UNDERSTANDING YOUR TREATMENT (treatments page)
   ------------------------------------------------------------------
   <Understanding />  id="how-it-works"

   Five stages from consultation to aftercare as a horizontal strip of
   photo cards that scrolls sideways on phones and sits in one row on
   wide screens. Each card: photo on top, stage name and one line.
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";

const TITLE = "How treatment works here";
const TEXT = "The same five stages for every treatment, so you always know what comes next.";
const STAGES = [
  { name: "Consultation", text: "You tell us what's wrong or what you'd like to change.", src: "/photos/hygienist-explaining-sm.jpg", alt: "A patient talking with the dental team", pos: "40% 40%" },
  { name: "Assessment", text: "We check your teeth and gums, with X-rays if needed.", src: "/photos/face-shield-exam-sm.jpg", alt: "A dentist examining a patient", pos: "50% 30%" },
  { name: "Your options", text: "Every option explained, with its cost, before anything starts.", src: "/photos/smile-photo-sm.jpg", alt: "A dentist photographing a patient's smile", pos: "50% 35%" },
  { name: "Treatment plan", text: "Visits booked at set times that suit you.", src: "/photos/two-dentists-scan-sm.jpg", alt: "Two dentists working together with a scanner", pos: "50% 40%" },
  { name: "Aftercare", text: "Clear steps for home and a follow-up when it helps.", src: "/photos/dentist-patient-light-sm.jpg", alt: "A patient resting after treatment", pos: "60% 40%" },
];

export default function Understanding() {
  return (
    <Reveal id="how-it-works" labelledBy="how-h" className="bg-header-background py-[clamp(5rem,11vw,9rem)] text-white">
      <div className="wrap">
        <SectionHeading id="how-h" title={TITLE} text={TEXT} align="split" tone="light" />
      </div>
      <ol className="wrap mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:overflow-visible">
        {STAGES.map((s) => (
          <li data-up key={s.name} className="w-[78vw] shrink-0 snap-start sm:w-[22rem] lg:w-auto">
            <Photo src={s.src} alt={s.alt} position={s.pos} className="aspect-[3/4]" reveal={false} sizes="(min-width:1024px) 18vw, 78vw" />
            <h3 className="mt-5 text-[22px]">{s.name}</h3>
            <p className="mt-2 text-[16px] text-white/80">{s.text}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  );
}
