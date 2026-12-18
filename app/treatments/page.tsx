/* Treatments page: the kinds of care, how treatment works, questions and
   the booking band. Sections live in components/treatments/ and home/. */

import type { Metadata } from "next";
import BookingBand from "@/components/home/booking/BookingBand";
import Faq from "@/components/home/faq/Faq";
import PageHero from "@/components/page/PageHero";
import TreatmentGroup from "@/components/treatments/TreatmentGroup";
import Understanding from "@/components/treatments/Understanding";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Treatments and dental services",
  description: "Check-ups, cleaning, fillings, crowns, whitening, extractions, root canals, dentures and children's dentistry at Serekego Dental, Welkom.",
};

export default function TreatmentsPage() {
  return (
    <>
      <PageHero
        title="Treatments, explained before they start"
        text="General dentistry for the whole family at the Medicyn Forum. Every treatment starts with a check-up and a plan in plain words, with the cost upfront."
        photo={{ src: "/photos/face-shield-exam.jpg", alt: "A dentist in a face shield examining a patient", pos: "50% 30%" }}
        cta={{ label: "Book a time", href: "/contact#book" }}
      />
      <TreatmentGroup group="general" photo={{ src: "/photos/dentist-patient-light.jpg", alt: "A dentist checking a patient's teeth under the light", pos: "60% 40%" }} />
      <TreatmentGroup group="preventive" flip tone="surface" photo={{ src: "/photos/hygienist-explaining.jpg", alt: "A dental assistant cleaning a patient's teeth", pos: "40% 40%" }} />
      <TreatmentGroup group="restorative" photo={{ src: "/photos/dentist-loupes.jpg", alt: "A dentist restoring a tooth with magnifying loupes", pos: "45% 40%" }} />
      <TreatmentGroup group="cosmetic" flip tone="surface" photo={{ src: "/photos/smile-photo.jpg", alt: "A dentist photographing a patient's smile", pos: "50% 40%" }} />
      <TreatmentGroup group="additional" photo={{ src: "/photos/microscope-treatment.jpg", alt: "A dentist treating a patient under a microscope", pos: "50% 30%" }} />
      <Understanding />
      <Faq id="treatment-faq" title="Common treatment questions" items={TREATMENT_FAQ} photo={{ src: "/photos/two-dentists-scan.jpg", alt: "Two dentists working together on a patient", pos: "50% 40%" }} flip />
      <BookingBand title="Not sure what you need?" text="Book a check-up and the dentist will explain your options and their costs before anything is done." />
    </>
  );
}
