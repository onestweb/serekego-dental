"use client";

/* ==================================================================
   PAGE HERO (treatments and contact pages)
   ------------------------------------------------------------------
   <PageHero title="..." text="..." photo={...} cta={{ label, href }} />

   The home hero's navy stage, calmer: the headline and a short intro
   on the left, a tall photo on the right inside a circle-cornered
   frame with the mint sweep of the clock drawn around its top corner.
   id="hero" so the navbar stays see-through over it.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; cta?: { label: string; href: string; external?: boolean }; second?: { label: string; href: string } };

export default function PageHero({ title, text, photo, cta, second }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.35)
      .fromTo(root.querySelector("[data-img]"), { clipPath: "circle(10% at 70% 30%)" }, { clipPath: "circle(90% at 50% 50%)", duration: 1.6, ease: "expo.out", clearProps: "clipPath" }, 0)
      .fromTo(root.querySelector("[data-sweep]"), { strokeDashoffset: 330 }, { strokeDashoffset: 0, duration: 1.8, ease: "expo.out" }, 0.3);
  });
  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="bg-header-background text-white">
      <div className="wrap grid items-end gap-12 pb-[clamp(3rem,7vw,6rem)] pt-36 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-44">
        <div className="pb-4">
          <h1 id="page-h" className="text-[clamp(2.8rem,6.6vw,6rem)] leading-[0.98]">
            <SplitWords>{title}</SplitWords>
          </h1>
          <p data-up className="mt-6 max-w-xl text-[19px] text-white/85">
            {text}
          </p>
          {(cta || second) && (
            <div data-up className="mt-9 flex flex-wrap gap-3">
              {cta && (
                <Button href={cta.href} external={cta.external} variant="mint" size="lg">
                  {cta.label}
                </Button>
              )}
              {second && (
                <Button href={second.href} variant="light" size="lg">
                  {second.label}
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="relative">
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority className="aspect-[4/5] !rounded-[40px] lg:aspect-[5/6]" sizes="(min-width:1024px) 40vw, 100vw" />
          <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute -right-5 -top-5 size-28 lg:-right-8 lg:-top-8 lg:size-36">
            <path data-sweep d="M60 8 A52 52 0 0 1 112 60" fill="none" stroke="var(--accent)" strokeWidth="9" strokeLinecap="round" strokeDasharray="330" />
          </svg>
        </div>
      </div>
    </section>
  );
}
