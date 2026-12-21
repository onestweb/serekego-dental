"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   Where it sits:
     import Hero from "@/components/home/hero/Hero";
     <Hero />   first on the home page

   Laid out like the Ngwasheng hero (light ground, solid white navbar,
   a centred promise with the buttons under it), with the client's
   Framer reference "Arc Flow Gallery" around it: a ring of square
   practice photos, overlapping like the hours on a clock face, with
   the promise in the middle.
   - On load the photos fly out from the centre to their place.
   - The ring turns slowly by itself, like a second hand.
   - Scrolling turns it faster; the quicker the scroll, the more each
     photo leans into the turn, then it settles again.
   - On phones the ring is a tall oval, so the photos pass above and
     below the words; the same motion runs on every screen size.
   One loop on GSAP's ticker places every photo (transform only).
   Reduced motion: the ring stands still, already in place.

   Sections in this file:
     1. CONTENT
     2. RING
     3. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealUp, revealWords, ScrollTrigger, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const KICKER = "Dentist in Welkom · Room 204, Medicyn Forum";
const HEADING = { line1: "Book your time.", line2: "Skip the queue." };
const SUB = "A set time for every patient, so you spend it in the chair, not in the waiting room.";
const PHOTOS = [
  { src: "family-xray", pos: "35% 40%" },
  { src: "xray-held", pos: "45% 40%" },
  { src: "room-smile", pos: "50% 35%" },
  { src: "xray-desk", pos: "40% 40%" },
  { src: "chair-check", pos: "50% 50%" },
  { src: "model-tall", pos: "50% 30%" },
  { src: "xray-screen", pos: "50% 40%" },
  { src: "room-wide", pos: "50% 35%" },
  { src: "xray-tall", pos: "50% 40%" },
  { src: "xray-tall-2", pos: "50% 50%" },
];
const COUNT = 16; // photos on the ring (the ten above, repeated)
const IDLE = 0.035; // turns per second on its own

/* ==================================================================
   2. RING
   ================================================================== */
function Ring() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const host = ref.current;
    if (!host) return;
    const cards = Array.from(host.querySelectorAll<HTMLElement>("[data-card]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tilts = cards.map((_, i) => ((i * 37) % 11) - 5); // a fixed, uneven lean per photo
    let angle = -Math.PI / 2, spread = still ? 1 : 0, lean = 0, lastScroll = 0;

    const size = () => {
      const w = host.clientWidth, h = host.clientHeight;
      const phone = w < 640;
      return { rx: phone ? w * 0.6 : Math.min(w * 0.4, 640), ry: phone ? h * 0.42 : Math.min(h * 0.38, 360) };
    };
    let dims = size();
    const ro = new ResizeObserver(() => (dims = size()));
    ro.observe(host);

    const place = () => {
      cards.forEach((c, i) => {
        const a = angle + (i / cards.length) * Math.PI * 2;
        const x = Math.cos(a) * dims.rx * spread;
        const y = Math.sin(a) * dims.ry * spread;
        const r = tilts[i] + lean * (i % 2 ? 1 : 0.7);
        c.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${(0.4 + spread * 0.6).toFixed(3)})`;
        // photos lower down sit in front, like a ring seen from slightly above
        c.style.zIndex = String(Math.round(Math.sin(a) * 50 + 50));
      });
    };
    place();
    if (still) return () => ro.disconnect();

    // fly out from the centre
    const state = { v: 0 };
    const intro = gsap.to(state, { v: 1, duration: 1.8, delay: 0.2, ease: "expo.out", onUpdate: () => { spread = state.v; } });

    // scroll: turns the ring, and the speed of the scroll leans the photos
    const st = ScrollTrigger.create({
      trigger: host,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        angle += (self.progress - lastScroll) * Math.PI * 1.2;
        lastScroll = self.progress;
        lean = gsap.utils.clamp(-14, 14, self.getVelocity() / 140);
      },
    });

    const tick = (_t: number, dt: number) => {
      angle += (Math.min(dt, 50) / 1000) * IDLE * Math.PI * 2;
      lean *= 0.9;
      place();
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      intro.kill();
      st.kill();
      ro.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {Array.from({ length: COUNT }, (_, i) => {
        const p = PHOTOS[i % PHOTOS.length];
        return (
          <div key={i} data-card className="absolute left-1/2 top-1/2 aspect-square w-[clamp(78px,10.5vw,170px)] overflow-hidden rounded-[10px] will-change-transform">
            <Image src={`/photos/${p.src}-sm.jpg`} alt="" fill sizes="170px" className="object-cover" style={{ objectPosition: p.pos }} priority={i < 6} />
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
    const tl = gsap.timeline({ delay: 0.35 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0).add(revealUp(root.querySelectorAll("[data-up]")), 0.4);
    gsap.to(root.querySelector("[data-words]"), { yPercent: 14, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 } });
  });

  return (
    <section ref={ref} id="hero" data-tone="light" aria-labelledby="hero-heading" className="relative isolate h-[100svh] min-h-[40rem] overflow-hidden bg-surface">
      <Ring />
      <div className="wrap relative z-[200] flex h-full flex-col items-center justify-center pt-16 text-center">
        <div data-words className="max-w-[74vw] sm:max-w-[40rem]">
          <p data-up className="text-[clamp(13px,1.2vw,15px)] font-semibold text-brand">
            {KICKER}
          </p>
          <h1 id="hero-heading" className="mt-4 text-[clamp(2.3rem,5vw,5rem)] leading-[0.98] tracking-[-0.04em]">
            <SplitWords>{HEADING.line1}</SplitWords>
            <br />
            <span className="text-brand">
              <SplitWords>{HEADING.line2}</SplitWords>
            </span>
          </h1>
          <p data-up className="mx-auto mt-5 max-w-md text-[clamp(15px,1.4vw,18px)] text-muted">
            {SUB}
          </p>
          <div data-up className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/book#book" size="lg">
              Book a time
            </Button>
            <Button href={`tel:${SITE.phone.tel}`} variant="ghost" size="lg">
              Call {SITE.phone.display}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
