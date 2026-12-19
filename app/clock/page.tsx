/* Treatments on the clock: every treatment with a dial showing how
   long it takes, then treatment questions. Sections live in components/clock/. */

import type { Metadata } from "next";
import ClockList from "@/components/clock/ClockList";
import TimeAnswers from "@/components/clock/TimeAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import ClockHero from "@/components/inner/ClockHero";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Treatments on the clock",
  description: "Check-ups, cleaning, fillings, crowns, root canals, extractions, dentures, whitening and children's dentistry at Serekego Dental, with how long each one takes.",
};

export default function ClockPage() {
  return (
    <>
      <ClockHero title="Know how long you'll be" text="Every treatment with its time in the chair, so you can book around work, school and the taxi home." />
      <ClockList />
      <TimeAnswers id="treatment-questions" title="About treatment" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
