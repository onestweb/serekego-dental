/* Book a time: three quick choices and a WhatsApp request, then booking
   questions. Sections live in components/book/ and clock/. */

import type { Metadata } from "next";
import WeekGrid from "@/components/book/WeekGrid";
import TimeAnswers from "@/components/clock/TimeAnswers";
import ClockHero from "@/components/inner/ClockHero";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Book a time",
  description: `Book a time at ${SITE.name}, Room 204, Medicyn Forum, Welkom, and skip the queue. Reception confirms on WhatsApp. ${SITE.phone.display}.`,
};

export default function BookPage() {
  return (
    <>
      <ClockHero title="Your time, not the queue" text="Choose a day and a time of day. Reception sends you the exact time on WhatsApp, and you walk straight in.">
        <div className="flex flex-wrap gap-3">
          <Button href="#book" variant="mint">Pick a time</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </ClockHero>
      <WeekGrid />
      <TimeAnswers id="questions" title="About booking" items={CONTACT_FAQ} />
    </>
  );
}
