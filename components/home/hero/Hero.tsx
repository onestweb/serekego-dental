"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   Calm on purpose. A deep navy stage: the promise on the left ("Book
   your time. Skip the queue."), the address and two buttons under
   it. On the right one practice photo sits in a round clock face,
   with quiet minute ticks and a mint arc that draws in to show how
   much of today's working day has gone. One small card says "Your
   time, kept". Scrolling turns the ticks and lifts the photo away,
   the same on every screen size; on phones the clock sits under the
   words. Reduced motion: everything is shown in place.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const HEADING = { line1: "Book your time.", line2: "Skip the queue." };
const SUB = "A set time for every patient at Serekego Dental, so you spend it in the chair, not in the waiting room.";
const WHERE = `${SITE.street}, ${SITE.streetLine2}, ${SITE.town}`;
const PHOTO = { src: "/photos/family-xray.jpg", alt: "A dentist showing a father and daughter an X-ray", pos: "35% 40%" };
const DAY = { open: 8 * 60, close: 17 * 60 }; // for the mint arc; CONFIRM with the hours in site.ts

/** How much of today's working day has gone, 0 to 1, in South African time. */
function dayGone() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Johannesburg", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
  const m = Number(parts.find((p) => p.type === "hour")?.value) * 60 + Number(parts.find((p) => p.type === "minute")?.value);
  return Math.max(0.04, Math.min(1, (m - DAY.open) / (DAY.close - DAY.open)));
}

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const q = (s: string) => root.querySelector(s);
    const tl = gsap.timeline({ delay: 0.15 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.45)
      .fromTo(q("[data-face]"), { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", duration: 1.4, ease: "expo.out" }, 0.2)
      .fromTo(q("[data-face] img"), { scale: 1.3 }, { scale: 1.05, duration: 1.8, ease: "expo.out" }, 0.2)
      .fromTo(q("[data-arc]"), { strokeDashoffset: 100 }, { strokeDashoffset: 100 - dayGone() * 100, duration: 1.6, ease: "power3.inOut" }, 0.6)
      .from(q("[data-chip]"), { autoAlpha: 0, y: 20, duration: 0.9, ease: "back.out(1.8)" }, 1.1);
    // scroll: the ticks turn and the clock lifts away
    const away = { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 };
    gsap.to(q("[data-ticks]"), { rotate: 90, ease: "none", scrollTrigger: away });
    gsap.to(q("[data-clock]"), { yPercent: -18, scale: 0.92, ease: "none", scrollTrigger: away });
    gsap.to(q("[data-words]"), { yPercent: -10, autoAlpha: 0.3, ease: "none", scrollTrigger: away });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate overflow-hidden bg-header-background text-white">
      <div className="wrap grid min-h-[100svh] items-center gap-12 pb-16 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div data-words className="text-center lg:text-left">
          <h1 id="hero-heading" className="text-[clamp(2.5rem,5.2vw,5.4rem)] leading-[0.98] lg:whitespace-nowrap">
            <SplitWords>{HEADING.line1}</SplitWords>
            <br />
            <span className="text-accent">
              <SplitWords>{HEADING.line2}</SplitWords>
            </span>
          </h1>
          <p data-up className="mx-auto mt-6 max-w-xl text-[clamp(17px,1.5vw,20px)] text-white/85 lg:mx-0">
            {SUB}
          </p>
          <p data-up className="mt-3 text-[15px] text-white/65">
            {WHERE}
          </p>
          <div data-up className="mt-10 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button href="/book#book" variant="mint" size="lg">
              Book a time
            </Button>
            <Button href={`tel:${SITE.phone.tel}`} variant="light" size="lg">
              Call {SITE.phone.display}
            </Button>
          </div>
        </div>

        {/* The clock face */}
        <div data-clock className="relative mx-auto aspect-square w-full max-w-[min(22rem,80vw)] lg:max-w-[32rem]">
          <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
            <g data-ticks style={{ transformOrigin: "100px 100px" }}>
              {Array.from({ length: 60 }, (_, i) => (
                <line key={i} x1="100" y1={i % 5 ? 2 : 0} x2="100" y2={i % 5 ? 5 : 7} stroke="#ffffff" strokeOpacity={i % 5 ? 0.25 : 0.6} strokeWidth={i % 5 ? 0.6 : 1.4} strokeLinecap="round" transform={`rotate(${i * 6} 100 100)`} />
              ))}
            </g>
            <circle data-arc cx="100" cy="100" r="92" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset="70" transform="rotate(-90 100 100)" />
          </svg>
          <div data-face className="absolute inset-[11%] overflow-hidden rounded-full">
            <Image src={PHOTO.src} alt={PHOTO.alt} fill priority sizes="(min-width:1024px) 28rem, 80vw" className="object-cover" style={{ objectPosition: PHOTO.pos }} />
          </div>
          <p data-chip className="absolute bottom-[6%] left-0 inline-flex items-center gap-2.5 rounded-full bg-white px-4 py-2.5 text-[15px] font-semibold text-foreground lg:-left-6">
            <span aria-hidden="true" className="size-2.5 rounded-full bg-accent" />
            Your time, kept
          </p>
        </div>
      </div>
    </section>
  );
}
