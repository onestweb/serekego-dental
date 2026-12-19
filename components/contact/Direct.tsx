/* ==================================================================
   WHATSAPP AND DIRECT CONTACT (contact page)
   ------------------------------------------------------------------
   <Direct />  id="direct"

   Three tall photo cards, one per way to reach the practice
   (WhatsApp, call, email), each a single big link with a line on when
   to use it. No icons: the photo and the words carry it.
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { SITE, whatsappHref } from "@/components/ui/site";

const TITLE = "Reach us directly";
const TEXT = "WhatsApp is quickest for booking or moving a time. For a sore tooth, call.";
const WAYS = [
  { name: "WhatsApp", line: "Book, move or ask about an appointment. Reception replies during working hours.", action: "Message us", href: whatsappHref(), external: true, src: "/photos/smile-photo-sm.jpg", alt: "A smiling patient in the chair", pos: "50% 35%" },
  { name: "Call", line: `Reception answers on ${SITE.phone.display}. Best for pain or anything urgent.`, action: SITE.phone.display, href: `tel:${SITE.phone.tel}`, external: false, src: "/photos/dentist-patient-light-sm.jpg", alt: "A dentist with a patient", pos: "60% 40%" },
  { name: "Email", line: "For medical aid paperwork, records and anything that isn't urgent.", action: "Write to us", href: `mailto:${SITE.email}`, external: false, src: "/photos/two-dentists-scan-sm.jpg", alt: "Two dentists reviewing a scan", pos: "50% 40%" },
];

export default function Direct() {
  return (
    <Reveal id="direct" labelledBy="direct-h" className="bg-surface py-section">
      <div className="wrap">
        <SectionHeading id="direct-h" title={TITLE} text={TEXT} align="split" />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {WAYS.map((w) => (
            <li data-up key={w.name}>
              <a href={w.href} target={w.external ? "_blank" : undefined} rel={w.external ? "noopener noreferrer" : undefined} className="group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-card p-7 text-white">
                <Photo src={w.src} alt={w.alt} position={w.pos} className="absolute inset-0 -z-0 !rounded-none transition-transform duration-[1.2s] ease-site group-hover:scale-105" reveal={false} sizes="(min-width:768px) 33vw, 100vw" />
                <span aria-hidden="true" /* taste-skill-ignore: scrim under text on a photo */ className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,30,51,.95),rgba(15,30,51,.1))]" />
                <span className="relative">
                  <span className="f-head block text-[34px] font-semibold tracking-[-0.02em]">{w.name}</span>
                  <span className="mt-2 block text-[16px] text-white/85">{w.line}</span>
                  <span className="mt-6 inline-flex min-h-12 items-center rounded-control bg-accent px-5 font-semibold text-foreground transition-colors group-hover:bg-white">{w.action}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
