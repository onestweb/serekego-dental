/* ==================================================================
   404 (Serekego Dental)
   ------------------------------------------------------------------
   Rendered by app/not-found.tsx.

   A navy stage like the hero: the clock mark large with a line of wit
   about being early, two buttons (home, contact) and the main links.
   ================================================================== */

import Link from "next/link";
import Button from "@/components/buttons/Button";
import { Mark } from "@/components/ui/brand/Logo";
import { NAV_LINKS } from "@/components/ui/site";

export default function NotFound() {
  return (
    <section id="hero" aria-labelledby="nf-h" className="bg-header-background text-white">
      <div className="wrap flex min-h-[90svh] flex-col items-start justify-center gap-8 pb-16 pt-36 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h1 id="nf-h" className="text-[clamp(2.8rem,7vw,6rem)]">
            This page isn&rsquo;t on the schedule.
          </h1>
          <p className="mt-5 text-[18px] text-white/80">The link may be old, or the page has moved. Your next appointment is easier to find:</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="mint">
              Back home
            </Button>
            <Button href="/contact" variant="light">
              Contact the practice
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[16px] text-white/75">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href.startsWith("#") ? `/${l.href}` : l.href} className="underline underline-offset-4 hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Mark className="size-56 md:size-80" line="#ffffff" />
      </div>
    </section>
  );
}
