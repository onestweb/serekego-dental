"use client";

/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   An index of treatments set large on the left; the photo on the
   right changes to match the treatment under the pointer (or the one
   tapped on a phone), with its one-line summary beneath. Each row
   links to that treatment on the treatments page.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Link from "next/link";
import { useState } from "react";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "The care we offer";
const TEXT = "General dentistry for the whole family, from the first check-up to a full set of dentures.";
const SHOW = ["check-up", "cleaning", "fillings", "extractions", "root-canal", "whitening"];
const PHOTO: Record<string, { src: string; alt: string; pos?: string }> = {
  "check-up": { src: "/photos/face-shield-exam.jpg", alt: "A dentist in a face shield examining a patient", pos: "50% 35%" },
  cleaning: { src: "/photos/hygienist-explaining.jpg", alt: "A dental assistant cleaning an older patient's teeth" },
  fillings: { src: "/photos/dentist-loupes.jpg", alt: "A dentist working closely with magnifying loupes" },
  extractions: { src: "/photos/patient-chair-view.jpg", alt: "A patient in the chair seen from beside the dentist" },
  "root-canal": { src: "/photos/microscope-treatment.jpg", alt: "Treatment under a dental microscope", pos: "50% 30%" },
  whitening: { src: "/photos/smile-photo.jpg", alt: "A dentist photographing a smiling patient's teeth", pos: "50% 40%" },
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const items = TREATMENTS.filter((t) => SHOW.includes(t.id));
  const [on, setOn] = useState(items[0].id);
  const cur = items.find((t) => t.id === on)!;

  return (
    <Reveal id="services" labelledBy="services-h" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHeading id="services-h" title={TITLE} text={TEXT} align="split" />
        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <ul data-up>
            {items.map((t) => (
              <li key={t.id}>
                <Link
                  href={`/treatments#${t.id}`}
                  onMouseEnter={() => setOn(t.id)}
                  onFocus={() => setOn(t.id)}
                  className={`f-head flex items-baseline justify-between gap-6 rounded-2xl px-4 py-4 text-[clamp(1.7rem,3.4vw,3rem)] font-semibold tracking-[-0.03em] transition-colors duration-300 ${
                    on === t.id ? "bg-surface text-brand" : "text-foreground/45 hover:text-foreground"
                  }`}
                >
                  {t.name.replace(" and consultations", "")}
                  <span className={`text-[15px] font-normal tracking-normal transition-opacity ${on === t.id ? "opacity-100" : "opacity-0"}`}>{t.time}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[4/5] overflow-hidden rounded-media">
              {items.map((t) => (
                <div key={t.id} className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-site ${t.id === on ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>
                  <Photo src={PHOTO[t.id].src} alt={PHOTO[t.id].alt} position={PHOTO[t.id].pos} className="absolute inset-0" reveal={false} sizes="(min-width:1024px) 40vw, 100vw" />
                </div>
              ))}
            </div>
            <p className="mt-5 text-[18px]" aria-live="polite">
              <span className="font-semibold">{cur.name}.</span> {cur.short}
            </p>
            <div className="mt-6">
              <Button href="/treatments" variant="ghost">
                All treatments
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
