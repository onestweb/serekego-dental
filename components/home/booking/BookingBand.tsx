/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="Talk to us about your teeth" photo={...} />

   A full-width photo band with the invitation set large on a deep
   navy wash on its left, and three ways to reach the practice: call,
   WhatsApp and the contact page.
   ================================================================== */

import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

export default function BookingBand({
  title = "Your time is waiting",
  text = "Choose a time that suits you and keep it. No queue, no guessing.",
  photo = { src: "/photos/dentist-loupes.jpg", alt: "A dentist at work with magnifying loupes", pos: "60% 40%" },
}: Props) {
  return (
    <Reveal id="book-now" labelledBy="book-now-h" className="px-2 pb-2 sm:px-3 sm:pb-3">
      <div className="relative isolate overflow-hidden rounded-[32px] text-white">
        <Photo src={photo.src} alt={photo.alt} position={photo.pos} className="absolute inset-0 -z-10 !rounded-none" sizes="100vw" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,30,51,.94)_0%,rgba(15,30,51,.8)_45%,rgba(15,30,51,.15)_100%)]" />
        <div className="wrap py-[clamp(5rem,11vw,9rem)]">
          <h2 id="book-now-h" className="max-w-2xl text-[clamp(2.6rem,6vw,5.4rem)]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <p data-up className="mt-5 max-w-md text-[18px] text-white/85">
            {text}
          </p>
          <div data-up className="mt-10 flex flex-wrap gap-3">
            <Button href={`tel:${SITE.phone.tel}`} variant="mint" size="lg">
              Call {SITE.phone.display}
            </Button>
            <Button href={whatsappHref("Hi Serekego Dental, I'd like to book an appointment.")} external variant="light" size="lg">
              WhatsApp us
            </Button>
            <Button href="/contact" variant="ghost" size="lg" className="!text-white !ring-white/40 hover:!ring-white">
              Contact page
            </Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
