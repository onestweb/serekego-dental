/* Treatments: every treatment as a photo card that opens to explain
   itself, then the treatment questions. */

import type { Metadata } from "next";
import ClockList from "@/components/clock/ClockList";
import TimeAnswers from "@/components/clock/TimeAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import ClockHero from "@/components/inner/ClockHero";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments explained by Serekego Dental, Welkom: what each one is, why it may be recommended, what happens and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <ClockHero title="Treatments, explained" text="Open a card to see what a treatment is, why it might be recommended and what to ask at your visit." />
      <ClockList />
      <BeforeAfter start={2} />
      <TimeAnswers id="treatment-questions" title="About treatment" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
