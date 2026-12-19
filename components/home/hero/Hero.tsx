"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   A deep navy stage with the Three.js clock ring turning behind the
   headline: practice photos and appointment times go round like the
   hours on a clock, and a mint sweep shows how much of today has
   passed. The promise sits in the middle ("Book your time. Skip the
   queue."), with buttons to book a time or call.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import dynamic from "next/dynamic";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

const ClockRing = dynamic(() => import("./ClockRing"), { ssr: false });

/* ==================================================================
   1. CONTENT
   ================================================================== */
const HEADING = { line1: "Book your time.", line2: "Skip the queue." };
const SUB = "A set time for every patient at Serekego Dental, so you spend it in the chair, not in the waiting room.";
const WHERE = `${SITE.street}, ${SITE.streetLine2}, ${SITE.town}`;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0).add(revealUp(root.querySelectorAll("[data-up]")), 0.45);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate min-h-[100svh] overflow-hidden bg-header-background text-white">
      <ClockRing className="absolute inset-0 -z-10" />
      {/* a soft scrim behind the words so they read over any passing photo */}
      <div aria-hidden="true" /* taste-skill-ignore: shade behind the see-through navbar over video */ className="absolute inset-x-0 top-0 -z-10 h-36 bg-[linear-gradient(to_bottom,var(--header-background)_30%,transparent)]" />
      <div aria-hidden="true" /* taste-skill-ignore: scrim behind the headline on video */ className="absolute inset-0 -z-10 [background:radial-gradient(ellipse_42%_34%_at_50%_45%,rgba(15,30,51,.92),rgba(15,30,51,.55)_60%,transparent_85%)]" />

      <div className="wrap flex min-h-[100svh] flex-col items-center justify-center pb-10 pt-32 text-center">
        <h1 id="hero-heading" className="text-[clamp(2.9rem,8.4vw,7.4rem)] leading-[0.95]">
          <SplitWords>{HEADING.line1}</SplitWords>
          <br />
          <span className="text-accent">
            <SplitWords>{HEADING.line2}</SplitWords>
          </span>
        </h1>
        <p data-up className="mt-6 max-w-xl text-[clamp(17px,1.5vw,20px)] text-white/85">
          {SUB}
        </p>
        <p data-up className="mt-3 text-[15px] text-white/65">
          {WHERE}
        </p>
        <div data-up className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/contact#book" variant="mint" size="lg">
            Book a time
          </Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="light" size="lg">
            Call {SITE.phone.display}
          </Button>
        </div>
      </div>
    </section>
  );
}
