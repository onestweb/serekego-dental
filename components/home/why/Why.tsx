"use client";

/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   Full screen, one reason at a time. On every screen size the section pins
   and fills the screen with a photo; each next reason opens as a
   circle growing from the middle of the page (like a clock face
   opening) over the one before, with its title set very large in
   white and its sentence underneath. A row of four short labels along
   the bottom shows where you are (on phones only the current label
   is spelled out). Under reduced motion the reasons are full-width
   photos, one under the other.
   Client references: kopp heroes "United Carriers circular reveal",
   testimonials "Masked panels".

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "What to expect here";
const REASONS = [
  { short: "Your day", title: "Start with your day", text: "Tell us which day and part of the day suit you, and reception works from there.", src: "/photos/family-xray.webp", alt: "A dentist treating a calm patient in a bright room", pos: "60% 40%" },
  { short: "Your concerns", title: "Say what brings you in", text: "Not sure what to book? Ask for an assessment, and the dentist examines you first.", src: "/photos/xray-held.webp", alt: "A dentist wearing magnifying loupes while working", pos: "45% 40%" },
  { short: "Plain words", title: "Findings in plain words", text: "Hear what was found, what the options are and what each one costs, before you decide.", src: "/photos/xray-desk.webp", alt: "A dental assistant talking an older patient through a treatment", pos: "40% 40%" },
  { short: "Next step", title: "Know the next step", text: "Before you leave, ask what comes next and when to come back.", src: "/photos/xray-tall-2.webp", alt: "Two dental staff caring for a patient in a modern surgery", pos: "50% 50%" },
];
const ALL = "(min-width: 1px)"; // every size; reduced motion never reaches here (useGsap)

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(0);
  // Full screen from the first paint, so the page doesn't change height (and jump) when the pin starts.
  const [pinned, setPinned] = useState(true);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const f = requestAnimationFrame(() => setPinned(false)); // reduced motion: the plain list
    return () => cancelAnimationFrame(f);
  }, []);
  const n = REASONS.length;

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(ALL, () => {
      setPinned(true);
      let tl: gsap.core.Timeline | undefined;
      // Build the pin only after React has switched the layout to full screen,
      // so ScrollTrigger measures the pinned size, not the stacked list.
      const raf = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const layers = gsap.utils.toArray<HTMLElement>("[data-layer]", root);
          const bar = root.querySelector<HTMLElement>("[data-progress]");
          gsap.set(layers.slice(1), { clipPath: "circle(0% at 50% 50%)" });
          tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.querySelector("[data-stage]"),
              start: "top top",
              end: () => `+=${innerHeight * (n - 0.5)}`,
              pin: true,
              refreshPriority: 2, // after the clocks above, before the dial below
              scrub: 0.5,
              onUpdate: (s) => {
                setActive(Math.min(n - 1, Math.round(s.progress * (n - 1))));
                if (bar) bar.style.transform = `scaleX(${s.progress})`;
              },
            },
          });
          // the hint goes once the first reason starts to change
          tl.to(root.querySelector("[data-hint]"), { autoAlpha: 0, y: 10, duration: 0.25 }, 0.05);
          layers.slice(1).forEach((l, i) => {
            // words never overlap: the old ones leave, the circle opens, the new ones arrive
            tl!.to(layers[i].querySelector("[data-copy]"), { autoAlpha: 0, y: -24, duration: 0.3, ease: "power1.in" }, i);
            tl!.fromTo(l.querySelector("[data-copy]"), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, i + 0.6);
            tl!.to(l, { clipPath: "circle(75% at 50% 50%)", ease: "power2.inOut", duration: 1 }, i);
            tl!.fromTo(l.querySelector("img"), { scale: 1.35 }, { scale: 1, ease: "power2.out", duration: 1 }, i);
          });
          ScrollTrigger.refresh();
        }),
      );
      return () => {
        cancelAnimationFrame(raf);
        tl?.scrollTrigger?.kill();
        tl?.kill();
        setPinned(false);
        setActive(0);
      };
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="bg-header-background text-white">
      <div data-stage className={`relative ${pinned ? "h-svh overflow-hidden" : "wrap py-section"}`}>
        <h2 id="why-h" className={pinned ? "absolute left-[var(--gutter)] top-24 z-20 sm:top-28 text-[18px] font-semibold text-[#8fe0bb]" : "text-[clamp(2.2rem,7vw,3.2rem)] tracking-[-0.03em]"}>
          {TITLE}
        </h2>

        <ul className={pinned ? "" : "mt-10 grid gap-5"}>
          {REASONS.map((r, i) => (
            <li key={r.title} data-layer className={pinned ? "absolute inset-0" : "relative min-h-[30rem] overflow-hidden rounded-[28px]"} style={pinned ? { zIndex: i + 1, clipPath: i ? "circle(0% at 50% 50%)" : undefined } : undefined}>
              <Image src={r.src} alt={r.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: r.pos }} />
              <div aria-hidden="true" /* taste-skill-ignore: neutral scrim under text on a photo */ className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(15,30,51,.25),rgba(15,30,51,.8))]" />
              <div data-copy className={`absolute inset-x-0 ${pinned ? "top-1/2 -translate-y-1/2 text-center" : "bottom-0 p-7"}`}>
                <h3 className={`mx-auto ${pinned ? "max-w-[15ch] px-5 text-[clamp(2.7rem,min(7.6vw,9svh),7.6rem)] leading-[0.92] tracking-[-0.045em]" : "text-[clamp(2rem,8vw,2.6rem)] leading-[1] tracking-[-0.03em]"}`}>{r.title}</h3>
                <p className={`mx-auto mt-5 max-w-md text-white/90 ${pinned ? "px-6 text-[clamp(17px,2.4vw,20px)]" : "text-[17px]"}`}>{r.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {pinned && (
          <>
            {/* scroll hint: a small mouse with a dot running down, gone after the first change */}
            <p data-hint aria-hidden="true" className="absolute inset-x-0 bottom-40 z-20 mx-auto flex w-max flex-col items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/80">
              <span className="relative block h-9 w-6 rounded-full border-2 border-white/70">
                <span className="absolute left-1/2 top-1.5 block size-1.5 -translate-x-1/2 rounded-full bg-[#8fe0bb] [animation:why-hint_1.6s_ease-in-out_infinite]" />
              </span>
              Scroll
            </p>
            {/* progress through the four reasons */}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 z-20 h-1 bg-white/15">
              <span data-progress className="block h-full origin-left scale-x-0 bg-[#8fe0bb]" />
            </span>
            <style>{`@keyframes why-hint { 0% { transform: translate(-50%, 0); opacity: 0 } 30% { opacity: 1 } 80% { transform: translate(-50%, 12px); opacity: 0 } 100% { opacity: 0 } } @media (prefers-reduced-motion: reduce) { [data-hint] span span { animation: none } }`}</style>
          </>
        )}
        {pinned && (
          <ol aria-hidden="true" className="absolute inset-x-0 bottom-24 z-20 mx-auto flex w-max gap-[clamp(0.9rem,4vw,3.5rem)] text-[15px] font-semibold">
            {REASONS.map((r, i) => (
              <li key={r.short} className={`flex items-center gap-2.5 transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-45"}`}>
                <span className={`size-2.5 rounded-full transition-colors duration-500 ${i <= active ? "bg-[#8fe0bb]" : "bg-white/50"}`} />
                <span className={i === active ? "" : "max-sm:hidden"}>{r.short}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
