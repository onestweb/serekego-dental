/* ==================================================================
   SECTION HEADING (Serekego)
   ------------------------------------------------------------------
   <SectionHeading id="why-h" title="Your time is kept" text="..." />
   Props: id, title, text?, align ("left" | "split"), tone
   ("dark" | "light"), as ("h1" | "h2").

   The treatment: no label above. A large sentence-case Sora title
   that rises word by word, with a small mint clock-hand tick in front
   of the first word. "split" puts the text beside the title on wide
   screens. Use inside <Reveal> so it animates.
   ================================================================== */

import { SplitWords } from "@/components/ui/motion/motion";

type Props = { id?: string; title: string; text?: string; align?: "left" | "split"; tone?: "dark" | "light"; as?: "h1" | "h2" };

export default function SectionHeading({ id, title, text, align = "left", tone = "dark", as: H = "h2" }: Props) {
  const muted = tone === "dark" ? "text-muted" : "text-white/80";
  return (
    <div className={align === "split" ? "grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16" : "max-w-3xl"}>
      <H id={id} className={`relative text-[clamp(2.2rem,4.6vw,4rem)] ${tone === "dark" ? "text-foreground" : "text-white"}`}>
        <span aria-hidden="true" /* taste-skill-ignore: hard-edged quarter clock dot, a drawn shape */ className="mr-3 inline-block h-[0.62em] w-[0.62em] -translate-y-[0.02em] rounded-full border-[0.09em] border-accent align-baseline [background:conic-gradient(var(--accent)_0_25%,transparent_0)]" />
        <SplitWords>{title}</SplitWords>
      </H>
      {text && (
        <p data-up className={`mt-5 max-w-xl text-[18px] leading-relaxed ${muted} ${align === "split" ? "lg:mt-0" : ""}`}>
          {text}
        </p>
      )}
    </div>
  );
}
