/* Contact and appointments: the enquiry desk, direct contact, where we
   are, hours, new patients, questions and the booking band.
   Sections live in components/contact/ and home/. */

import type { Metadata } from "next";
import Direct from "@/components/contact/Direct";
import EnquiryForm from "@/components/contact/EnquiryForm";
import Hours from "@/components/contact/Hours";
import NewPatients from "@/components/contact/NewPatients";
import BookingBand from "@/components/home/booking/BookingBand";
import Faq from "@/components/home/faq/Faq";
import Visit from "@/components/home/visit/Visit";
import PageHero from "@/components/page/PageHero";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact and appointments",
  description: `Request an appointment at ${SITE.name}, ${SITE.addressLine}. Call ${SITE.phone.display} or WhatsApp us.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let's find you a time"
        text="Send a request, message us on WhatsApp or call reception. Every patient gets a set time, so you won't wait in a queue."
        photo={{ src: "/photos/dentist-patient-light.jpg", alt: "A relaxed patient in the dental chair", pos: "60% 40%" }}
        cta={{ label: `Call ${SITE.phone.display}`, href: `tel:${SITE.phone.tel}` }}
        second={{ label: "Request online", href: "#book" }}
      />
      <EnquiryForm />
      <Direct />
      <Visit id="find-us" full />
      <Hours />
      <NewPatients />
      <Faq id="contact-faq" title="Questions about appointments" items={CONTACT_FAQ} photo={{ src: "/photos/braces-closeup.jpg", alt: "A close-up of a patient's teeth", pos: "50% 40%" }} tone="surface" />
      <BookingBand title="Talk to us today" text="Call, WhatsApp or send a request, and reception will find you a time." />
    </>
  );
}
