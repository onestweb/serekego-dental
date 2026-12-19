/* Room 204: up to the practice in the Medicyn Forum, then hours and
   the map. Sections live in components/room/. */

import type { Metadata } from "next";
import TimeAnswers from "@/components/clock/TimeAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import ClockHero from "@/components/inner/ClockHero";
import Building from "@/components/room/Building";
import Visit from "@/components/room/Visit";
import { SITE } from "@/components/ui/site";
import { HOME_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Room 204, Medicyn Forum",
  description: `Find ${SITE.name} in Room 204 of the Medicyn Forum, 52 Bok Street, Welkom: the way up, the hours and the map.`,
};

export default function RoomPage() {
  return (
    <>
      <ClockHero title="Room 204, Medicyn Forum" text="Upstairs at 52 Bok Street, in the centre of Welkom. Here's the way up, and when we're in." />
      <Building />
      <Visit id="find-us" full />
      <TimeAnswers id="general-questions" title="Before you come" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
