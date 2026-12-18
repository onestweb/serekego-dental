/* ==================================================================
   INFORMATION FOR NEW PATIENTS (contact page)
   ------------------------------------------------------------------
   <NewPatients />  id="new-patients"

   A wide photo with a white card over it: how to ask for a first
   appointment, and what to bring, as a plain list in large type.
   ================================================================== */

import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";

const BRING = [
  "Your ID or passport",
  "Your medical aid card, if you have one",
  "A list of medicines you take",
  "Earlier X-rays or dental records, if you have them",
];

export default function NewPatients() {
  return (
    <Reveal id="new-patients" labelledBy="np-h" className="pb-[clamp(5rem,11vw,9rem)]">
      <div className="wrap grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
        <Photo src="/photos/hygienist-explaining.jpg" alt="A new patient listening as the team explains her visit" position="40% 40%" className="aspect-[4/3] lg:aspect-[4/5]" />
        <div className="rounded-card bg-surface p-8 sm:p-12">
          <h2 id="np-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)]">
            <SplitWords>New to the practice?</SplitWords>
          </h2>
          <p data-up className="mt-5 text-[18px]">
            Request your first appointment with the form above, on WhatsApp or by phone. Your first visit takes about 45 minutes, so we can get to know your teeth properly.
          </p>
          <p data-up className="mt-8 font-semibold">Please bring</p>
          <ul data-up className="mt-3 grid gap-2">
            {BRING.map((b) => (
              <li key={b} className="rounded-2xl bg-white px-5 py-4 text-[17px]">
                {b}
              </li>
            ))}
          </ul>
          <p data-up className="mt-6 text-[17px]">Questions before you come? Ask reception on WhatsApp or by phone.</p>
          <div data-up className="mt-8">
            <Button href="/contact#book">Request my first visit</Button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
