/* About Us: the dentist and how a visit runs. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import ClockHero from "@/components/inner/ClockHero";

export const metadata: Metadata = {
  title: "About Us",
  description: "Serekego Dental, a general dental practice in Room 204, Medicyn Forum, 52 Bok Street, Welkom. Who you will see and how a visit runs.",
};

export default function AboutPage() {
  return (
    <>
      <ClockHero title="About the practice" text="Who you will see in Room 204, and how a visit runs from your first question to your next step." />
      <Dentist />
      <Approach />
      <BookingBand />
    </>
  );
}
