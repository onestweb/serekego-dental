"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   Four steps from booking to leaving with a plan. On wide screens a
   photo stays pinned on the left and changes as each step reaches the
   middle of the screen; on phones every step carries its own photo.
   Ends with a link to the contact page.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit";
const TEXT = "What happens from the moment you book to the moment you leave.";
const PHOTOS = [
  { src: "/photos/smile-photo.jpg", alt: "A dentist taking a photo of a smiling patient's teeth", pos: "50% 35%" },
  { src: "/photos/patient-chair-view.jpg", alt: "A patient settled in the chair before treatment", pos: "50% 50%" },
  { src: "/photos/face-shield-exam.jpg", alt: "A dentist examining a patient's teeth", pos: "50% 30%" },
  { src: "/photos/hygienist-explaining.jpg", alt: "A patient listening as her treatment is explained", pos: "40% 40%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const [on, setOn] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setOn(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((s) => s && io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <Reveal id="first-visit" labelledBy="visit-h" className="bg-surface py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <SectionHeading id="visit-h" title={TITLE} text={TEXT} align="split" />
        <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-media">
              {PHOTOS.map((p, i) => (
                <div key={p.src} className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-site ${i === on ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}>
                  <Photo {...p} position={p.pos} className="absolute inset-0" reveal={false} sizes="45vw" />
                </div>
              ))}
            </div>
          </div>
          <ol className="grid gap-6 lg:gap-0">
            {VISIT_STEPS.map((s, i) => (
              <li key={s.title} data-i={i} ref={(el) => { steps.current[i] = el; }} className="lg:flex lg:min-h-[70vh] lg:flex-col lg:justify-center">
                <Photo {...PHOTOS[i]} position={PHOTOS[i].pos} className="mb-6 aspect-[4/3] lg:hidden" reveal={false} />
                <p className={`f-head text-[clamp(4rem,9vw,8rem)] font-semibold leading-none tracking-[-0.04em] transition-colors duration-500 ${i === on ? "text-brand" : "text-foreground/15"}`} aria-hidden="true">
                  {["08:00", "08:05", "08:10", "08:40"][i]}
                </p>
                <h3 className="mt-4 text-[clamp(1.7rem,2.6vw,2.4rem)]">{s.title}</h3>
                <p className="mt-3 max-w-md text-[18px]">{s.text}</p>
                {i === VISIT_STEPS.length - 1 && (
                  <div className="mt-8">
                    <Button href="/contact">Contact the practice</Button>
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  );
}
