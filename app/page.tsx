/* Home page: the sections in order (components/home/<name>/).
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx.
   Testimonials are left out on purpose: the practice has no positive
   public reviews yet, and none are ever invented. CONFIRM once it has some. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import Faq from "@/components/home/faq/Faq";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Visit from "@/components/home/visit/Visit";
import Why from "@/components/home/why/Why";
import { HOME_FAQ } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Why />
      <Services />
      <Dentist />
      <FirstVisit />
      <Faq id="faq" title="Questions patients ask" items={HOME_FAQ} photo={{ src: "/photos/braces-closeup.jpg", alt: "A close-up of a patient's teeth during a check-up", pos: "50% 40%" }} />
      <Visit />
      <BookingBand />
    </>
  );
}
