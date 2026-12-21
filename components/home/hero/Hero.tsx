"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   Built like the Ngwasheng hero (navy stage, the promise centred,
   a moving row of photos under it, the buttons below) with the
   client's Framer reference "Arc Flow Gallery" as the row:
   1. On load the practice photos sit in one small stack,
   2. fan out into a turning ring (a clock face),
   3. then open into a curved carousel: a row of tall photos seen
      from inside a cylinder, larger and turned in at the edges,
      flat and facing you in the middle, gliding sideways forever.
   Scrolling speeds the row up for a moment (the faster the scroll,
   the faster it runs), the same on every screen size.
   One loop on GSAP's ticker places every photo (transform only).
   Reduced motion: no intro; the row stands still.

   Sections in this file:
     1. CONTENT
     2. CURVED ROW
     3. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealUp, revealWords, ScrollTrigger, SplitWords, useGsap, watchVisible } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const KICKER = "Your dentist at Room 204, Medicyn Forum, Welkom";
const HEADING = { line1: "Request a time", line2: "that suits you." };
const SUB = "Choose the day and the part of the day you prefer. Reception replies with a confirmed time.";
const PHOTOS = [
  { src: "family-xray", alt: "A dentist showing a father and daughter an X-ray", pos: "35% 40%" },
  { src: "chair-check", alt: "A dentist checking a patient's teeth", pos: "55% 50%" },
  { src: "room-smile", alt: "A patient smiling in the chair", pos: "50% 35%" },
  { src: "xray-held", alt: "A dentist holding up an X-ray", pos: "45% 40%" },
  { src: "model-tall", alt: "A dentist at work with a patient", pos: "50% 30%" },
  { src: "xray-desk", alt: "A patient talked through an X-ray", pos: "40% 40%" },
  { src: "room-wide", alt: "A dentist examining a patient", pos: "50% 35%" },
  { src: "xray-screen", alt: "X-rays on the screen", pos: "50% 40%" },
  { src: "xray-tall", alt: "An X-ray held to the light", pos: "50% 40%" },
  { src: "xray-tall-2", alt: "A patient cared for in the surgery", pos: "50% 50%" },
];
const COUNT = 12; // cards on the row (the photos above, repeated)
const SPEED = 42; // px per second, right to left
const W = "clamp(132px,16vw,250px)"; // one card's width; cards are 4:5

/* ==================================================================
   2. CURVED ROW
   ================================================================== */
function CurvedRow() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const cards = Array.from(row.querySelectorAll<HTMLElement>("[data-card]"));
    const n = cards.length;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // intro: fan 0 = one stack, 1 = ring;  open 0 = ring, 1 = curved row
    const s = { fan: still ? 1 : 0, open: still ? 1 : 0 };
    let offset = 0, spin = 0, boost = 0;

    const place = () => {
      const width = row.clientWidth, height = row.clientHeight;
      const w = cards[0].offsetWidth;
      const step = w + Math.max(8, w * 0.05);
      const loop = step * n;
      const ringR = Math.min(height * 0.34, width * 0.4);
      const e = gsap.parseEase("power3.inOut")(s.open);
      cards.forEach((el, i) => {
        // the row
        let x = (i * step - offset) % loop;
        if (x < 0) x += loop;
        x -= loop / 2 - width / 2 + w / 2;
        const c = (x + w / 2 - width / 2) / (width / 2); // -1 left edge, 0 middle, 1 right edge
        const d = Math.min(Math.abs(c), 1.5);
        // the ring (and the stack, at fan 0)
        const a = spin + (i / n) * Math.PI * 2;
        const rx = width / 2 - w / 2 + Math.cos(a) * ringR * s.fan + (1 - s.fan) * (i % 3) * 3;
        const ry = Math.sin(a) * ringR * s.fan - (1 - s.fan) * (i % 4) * 3;
        const tx = rx + (x - rx) * e, ty = ry * (1 - e);
        const rot = -c * 30 * e;
        const sc = 0.42 + (1 + d * 0.28 - 0.42) * e;
        el.style.transform = `translate3d(${tx.toFixed(1)}px,${ty.toFixed(1)}px,0) rotateY(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
        el.style.zIndex = String(e > 0.5 ? 100 - Math.round(d * 40) : Math.round(Math.sin(a) * 40 + 50));
      });
    };

    place();
    addEventListener("resize", place);
    if (still) return () => removeEventListener("resize", place);

    const intro = gsap.timeline({ delay: 0.5 })
      .to(s, { fan: 1, duration: 1.3, ease: "expo.out" })
      .to(s, { open: 1, duration: 1.5, ease: "none" }, "+=0.5");

    // scroll: a burst of speed in the scroll's direction
    const st = ScrollTrigger.create({
      trigger: row,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => { boost = gsap.utils.clamp(-900, 900, self.getVelocity() * 0.5); },
    });

    const seen = watchVisible(row);
    const tick = (_t: number, delta: number) => {
      if (!seen.on) return; // off screen: no work
      const dt = Math.min(delta, 64) / 1000;
      spin += dt * 0.6 * (1 - s.open);
      offset += (SPEED + boost) * dt * s.open;
      boost *= 0.93;
      place();
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      seen.stop();
      intro.kill();
      st.kill();
      removeEventListener("resize", place);
    };
  }, []);

  return (
    <div ref={ref} className="relative w-full [perspective:1000px]" style={{ height: `calc(${W} * 1.25 * 1.4)` }}>
      {Array.from({ length: COUNT }, (_, i) => {
        const p = PHOTOS[i % PHOTOS.length];
        return (
          <div key={i} data-card className="absolute left-0 top-1/2 aspect-[4/5] overflow-hidden rounded-[6px] will-change-transform" style={{ width: W, marginTop: `calc(${W} * 1.25 / -2)` }}>
            <Image src={`/photos/${p.src}-sm.webp`} alt={i < PHOTOS.length ? p.alt : ""} fill priority={i < 6} sizes="250px" className="object-cover" style={{ objectPosition: p.pos }} />
          </div>
        );
      })}
    </div>
  );
}

/* ==================================================================
   3. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0.1).add(revealUp(root.querySelectorAll("[data-up]")), 0.35);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-header-background pb-12 pt-32 text-white">
      <div className="wrap text-center">
        <p data-up className="text-[clamp(14px,1.3vw,17px)] font-semibold text-[#8fe0bb]">
          {KICKER}
        </p>
        <h1 id="hero-heading" className="mt-3 text-[clamp(2.4rem,5.4vw,5.4rem)] leading-[0.98] tracking-[-0.04em]">
          <SplitWords>{HEADING.line1}</SplitWords> <br className="sm:hidden" />
          <span className="text-accent">
            <SplitWords>{HEADING.line2}</SplitWords>
          </span>
        </h1>
        <p data-up className="mx-auto mt-4 max-w-xl text-[clamp(16px,1.25vw,18px)] text-white/80">
          {SUB}
        </p>
      </div>

      <div className="mt-2">
        <CurvedRow />
      </div>

      <div data-up className="wrap mt-2 flex flex-wrap justify-center gap-3">
        <Button href="/#book" variant="mint" size="lg">
          Book an Appointment
        </Button>
        <Button href={`tel:${SITE.phone.tel}`} variant="light" size="lg">
          Call {SITE.phone.display}
        </Button>
      </div>
    </section>
  );
}
