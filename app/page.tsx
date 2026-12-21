/* Home page: the sections in order (components/home/<name>/), then the
   request form (#book), the way up to Room 204 (#building), the hours
   and map (#find-us) and the common questions. Navbar, footer,
   assistant and smooth scrolling come from app/layout.tsx. */

import WeekGrid from "@/components/book/WeekGrid";
import TimeAnswers from "@/components/clock/TimeAnswers";
import BookingBand from "@/components/home/booking/BookingBand";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import Building from "@/components/room/Building";
import Visit from "@/components/room/Visit";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Why />
      <Services />
      <BeforeAfter />
      <FirstVisit />
      <Reviews />
      <WeekGrid />
      <Building />
      <Visit id="find-us" full />
      <TimeAnswers id="questions" title="Common questions" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
