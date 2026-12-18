"use client";

/* ==================================================================
   REVEAL (scroll reveals for a whole section)
   ------------------------------------------------------------------
   <Reveal as="section" id="practice" className="...">
     <h2 data-head>...</h2>  <p data-up>...</p>  <div data-img>...</div>
   </Reveal>

   Inside it: [data-word] (from SplitWords) rise, [data-up] lifts in,
   [data-img] unmasks from a circle (the logo's clock face) and
   settles from a slight zoom. Runs once per section; under reduced
   motion everything simply sits in place.
   ================================================================== */

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, revealUp, revealWords, useGsap } from "@/components/ui/motion/motion";

type Props = { as?: ElementType; id?: string; className?: string; children: ReactNode; labelledBy?: string };

export default function Reveal({ as: Tag = "section", id, className = "", children, labelledBy }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 78%", once: true } });
    const words = root.querySelectorAll("[data-word]");
    const ups = root.querySelectorAll("[data-up]");
    const imgs = root.querySelectorAll("[data-img]");
    if (imgs.length)
      tl.fromTo(imgs, { clipPath: "circle(12% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.4, ease: "expo.out", stagger: 0.12, clearProps: "clipPath" }, 0)
        .from(root.querySelectorAll("[data-img] img"), { scale: 1.18, duration: 1.8, ease: "expo.out", stagger: 0.12 }, 0);
    if (words.length) tl.add(revealWords(words), 0.05);
    if (ups.length) tl.add(revealUp(ups), 0.2);
  });
  return (
    <Tag ref={ref} id={id} className={className} aria-labelledby={labelledBy}>
      {children}
    </Tag>
  );
}
