"use client";

/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   A timetable, not a menu of cards. Each treatment is one wide row:
   its name on the left and how long it takes set very large in blue
   on the right, because time is what this practice is about. The rows
   stretch out from the left as they scroll into view. On wide screens
   a photo of the treatment follows the pointer while you are over a
   row, and the row's one-line summary slides open. Each row links to
   that treatment on the treatments page.
   Client references: kopp services "Vooban" (oversized figures, rows
   expanding horizontally) and "Paris by Emily" (cursor image reveal).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, SplitWords, useGsap, revealWords } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "The care we offer";
const TEXT = "General dentistry for the whole family, from the first check-up to a full set of dentures.";
const SHOW = ["check-up", "cleaning", "fillings", "extractions", "root-canal", "whitening"];
const PHOTO: Record<string, { src: string; pos?: string }> = {
  "check-up": { src: "/photos/face-shield-exam-sm.jpg", pos: "50% 35%" },
  cleaning: { src: "/photos/hygienist-explaining-sm.jpg" },
  fillings: { src: "/photos/dentist-loupes-sm.jpg" },
  extractions: { src: "/photos/patient-chair-view-sm.jpg" },
  "root-canal": { src: "/photos/microscope-treatment-sm.jpg", pos: "50% 30%" },
  whitening: { src: "/photos/smile-photo-sm.jpg", pos: "50% 40%" },
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const items = TREATMENTS.filter((t) => SHOW.includes(t.id));
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState<string | null>(null);

  useGsap(ref, (root) => {
    gsap.timeline({ scrollTrigger: { trigger: root, start: "top 75%", once: true } }).add(revealWords(root.querySelectorAll("[data-word]")));
    root.querySelectorAll("[data-row]").forEach((row) => {
      gsap.fromTo(row, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out", scrollTrigger: { trigger: row, start: "top 92%", end: "top 62%", scrub: 0.5 } });
    });
    // The photo that follows the pointer (wide screens with a mouse only)
    const card = root.querySelector<HTMLElement>("[data-cursor]");
    if (!card || !matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    const x = gsap.quickTo(card, "x", { duration: 0.55, ease: "power3" });
    const y = gsap.quickTo(card, "y", { duration: 0.55, ease: "power3" });
    const list = root.querySelector<HTMLElement>("[data-list]")!;
    const move = (e: PointerEvent) => {
      const b = list.getBoundingClientRect();
      x(e.clientX - b.left);
      y(e.clientY - b.top);
    };
    list.addEventListener("pointermove", move);
    return () => list.removeEventListener("pointermove", move);
  });

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="py-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="services-h" className="text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.04em]">
            <SplitWords>{TITLE}</SplitWords>
          </h2>
          <p className="max-w-sm text-[18px] text-muted">{TEXT}</p>
        </div>

        <ul data-list className="relative mt-[clamp(3rem,6vw,5rem)]" onPointerLeave={() => setOn(null)}>
          {items.map((t) => (
            <li key={t.id} data-row>
              <Link
                href={`/treatments#${t.id}`}
                onPointerEnter={() => setOn(t.id)}
                onFocus={() => setOn(t.id)}
                onBlur={() => setOn(null)}
                className="group grid items-center gap-x-6 py-[clamp(1rem,2.2vw,1.6rem)] sm:grid-cols-[1fr_auto]"
              >
                <span className="f-head text-[clamp(1.7rem,3.4vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.03em] transition-[transform,color] duration-500 ease-site group-hover:translate-x-3 group-hover:text-brand group-focus-visible:translate-x-3">
                  {t.name.replace(" and consultations", "")}
                </span>
                <span className="f-head mt-1 text-[1.35rem] sm:mt-0 sm:text-right sm:text-[clamp(1.5rem,4.2vw,4rem)] font-semibold leading-none tracking-[-0.04em] text-brand tnum">{t.time.replace(" minutes", " min")}</span>
                <span className={`grid transition sm:col-span-2-[grid-template-rows,opacity] duration-500 ease-site ${on === t.id ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                  <span className="overflow-hidden">
                    <span className="block max-w-xl pt-3 text-[17px] text-muted group-hover:translate-x-3">{t.short}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}

          {/* Pointer photo */}
          <li data-cursor aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block">
            <div className={`relative -ml-32 -mt-40 aspect-[4/5] w-64 overflow-hidden rounded-[26px] transition-[transform,opacity] duration-500 ease-site ${on ? "rotate-[-4deg] scale-100 opacity-100" : "rotate-0 scale-50 opacity-0"}`}>
              {items.map((t) => (
                <Image key={t.id} src={PHOTO[t.id].src} alt="" fill sizes="16rem" className={`object-cover transition-opacity duration-300 ${on === t.id ? "opacity-100" : "opacity-0"}`} style={{ objectPosition: PHOTO[t.id].pos }} />
              ))}
            </div>
          </li>
        </ul>

        <div className="mt-10">
          <Button href="/treatments" variant="ghost">
            All treatments
          </Button>
        </div>
      </div>
    </section>
  );
}
