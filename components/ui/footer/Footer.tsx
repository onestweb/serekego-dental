"use client";

/* ==================================================================
   FOOTER (Serekego Dental)
   ------------------------------------------------------------------
   Rendered once in app/layout.tsx.

   A deep navy close: the clock mark drawn large, turning slowly as the
   footer comes into view, beside a statement line ("Your time is
   kept."), then columns for the practice, links, contact and hours,
   and a bottom row with privacy, copyright and the studio credit.

   Sections in this file:
     1. CONTENT
     2. FOOTER
   ================================================================== */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo, Mark } from "@/components/ui/brand/Logo";
import { onSectionClick } from "@/components/ui/navbar/sections";
import { FOOTER_LINKS, SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";
import { copyright, scrollToTop, useYear } from "./footerTools";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const STATEMENT = "See you in Room 204.";
const ABOUT = "A dental practice in Room 204 of the Medicyn Forum, 52 Bok Street, Welkom.";

/* ==================================================================
   2. FOOTER
   ================================================================== */
export default function Footer() {
  const year = useYear();
  const pathname = usePathname();
  const router = useRouter();
  const hours = [
    { d: "Monday to Friday", h: WEEK[0].closed ? "Closed" : `${WEEK[0].open} to ${WEEK[0].close}` },
    { d: "Saturday", h: WEEK[5].closed ? "Closed" : `${WEEK[5].open} to ${WEEK[5].close}` },
    { d: "Sunday", h: WEEK[6].closed ? "Closed" : `${WEEK[6].open} to ${WEEK[6].close}` },
  ];

  return (
    <footer className="bg-header-background text-white">
      <div className="wrap pb-10 pt-[clamp(4rem,9vw,7rem)]">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <p className="f-head max-w-3xl text-[clamp(2.8rem,7vw,6.2rem)] font-semibold leading-[0.95] tracking-[-0.03em]">{STATEMENT}</p>
          <Mark className="size-28 shrink-0 animate-[spin_60s_linear_infinite] md:size-40" line="#ffffff" />
        </div>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <span className="text-[30px]">
              <Logo tone="light" />
            </span>
            <p className="mt-4 max-w-xs text-[16px] text-white/75">{ABOUT}</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-[15px] text-white/60">Explore</p>
            <ul className="mt-3 grid gap-2 text-[16px]">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={(e) => onSectionClick(e, l.href, pathname, router)} className="hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[15px] text-white/60">Contact</p>
            <address className="mt-3 grid gap-2 text-[16px] not-italic">
              <span>
                {SITE.street}
                <br />
                {SITE.streetLine2}, {SITE.town}
              </span>
              <a href={`tel:${SITE.phone.tel}`} className="hover:text-accent">
                {SITE.phone.display}
              </a>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-accent">
                {SITE.email}
              </a>
            </address>
          </div>
          <div>
            <p className="text-[15px] text-white/60">Hours</p>
            <dl className="mt-3 grid gap-2 text-[16px] tnum">
              {hours.map((h) => (
                <div key={h.d}>
                  <dt className="text-white/75">{h.d}</dt>
                  <dd>{h.h}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t-0 text-[14px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {copyright(year)}. <Link href="/privacy" className="underline underline-offset-4 hover:text-white">Privacy policy</Link>
          </p>
          <div className="flex items-center gap-6">
            <a href={SITE.credit.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              {SITE.credit.label}
            </a>
            <button type="button" onClick={scrollToTop} className="min-h-11 rounded-control bg-white/10 px-4 py-2 text-white hover:bg-white/20">
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
