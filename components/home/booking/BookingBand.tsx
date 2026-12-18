"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   A clock face opening into the page, no split box. A photo opens as a
   circle from the middle of the dark navy until it fills the whole
   section (scrubbed to the scroll) and dims under the words. On top,
   the time in Welkom right now is set very large in green, ticking
   with the minute, over the invitation and the buttons.
   Client references: kopp heroes "United Carriers circular reveal",
   footers "Background reveal".
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/buttons/Button";
import { gsap, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";
import { salonNow } from "@/lib/hours";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export default function BookingBand({
  title = "Your time is waiting",
  text = "Choose a time that suits you and keep it. No queue, no guessing.",
  photo = { src: "/photos/dentist-loupes.jpg", alt: "A dentist at work with magnifying loupes", pos: "60% 40%" },
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(clock(salonNow().minutes));
    const f = requestAnimationFrame(tick);
    const t = setInterval(tick, 15_000);
    return () => {
      cancelAnimationFrame(f);
      clearInterval(t);
    };
  }, []);

  useGsap(ref, (root) => {
    const pic = root.querySelector("[data-pic]");
    gsap.fromTo(pic, { clipPath: "circle(9% at 50% 45%)" }, { clipPath: "circle(80% at 50% 45%)", ease: "none", scrollTrigger: { trigger: root, start: "top 85%", end: "top 10%", scrub: 0.6 } });
    gsap.fromTo(root.querySelector("[data-pic] img"), { scale: 1.35, rotate: -6 }, { scale: 1, rotate: 0, ease: "none", scrollTrigger: { trigger: root, start: "top 85%", end: "bottom top", scrub: true } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 35%", once: true } });
    tl.from(root.querySelector("[data-clock]"), { yPercent: 40, autoAlpha: 0, duration: 1.2, ease: "expo.out" }).add(revealWords(root.querySelectorAll("[data-word]")), 0.15).from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out" }, 0.35);
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="relative isolate overflow-hidden bg-header-background text-white">
      <div data-pic className="absolute inset-0 -z-10">
        <Image src={photo.src} alt={photo.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: photo.pos }} />
        <div className="absolute inset-0 bg-[rgba(15,30,51,.72)]" />
      </div>

      <div className="wrap flex min-h-[clamp(36rem,95svh,58rem)] flex-col items-center justify-center py-[clamp(4rem,9vw,7rem)] text-center">
        <p data-clock aria-hidden="true" className="f-head text-[clamp(5.5rem,19vw,17rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-[#8fe0bb] tnum">
          {now ?? "08:00"}
        </p>
        <h2 id="book-now-h" className="mt-4 text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98] tracking-[-0.04em]">
          <SplitWords>{title}</SplitWords>
        </h2>
        <p data-up className="mt-5 max-w-md text-[19px] text-white/85">
          {text}
        </p>
        <div data-up className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={`tel:${SITE.phone.tel}`} variant="mint" size="lg">
            Call {SITE.phone.display}
          </Button>
          <Button href={whatsappHref("Hi Serekego Dental, I'd like to book a time.")} external variant="light" size="lg">
            WhatsApp us
          </Button>
        </div>
      </div>
    </section>
  );
}
