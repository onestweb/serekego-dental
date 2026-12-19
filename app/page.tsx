/* Home page: the sections in order (components/home/<name>/).
   The first visit comes early, because a booked time is the
   practice's promise; booking, hours, map and questions live on /book
   and /room-204.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <FirstVisit />
      <Why />
      <Practice />
      <Services />
      <Dentist />
      <BookingBand />
    </>
  );
}
