"use client";

/* ==================================================================
   NAVBAR (Serekego Dental)
   ------------------------------------------------------------------
   Rendered once in app/layout.tsx.

   Desktop: a floating pill inset from the edges, the logo on the
   left, links in the middle and a live "open now" clock dot beside
   the "Book a time" button. Over the hero it is see-through glass-free
   white text on the dark scene; after scrolling it turns solid white.
   Phone: a round menu button opens a sheet that rises from the
   bottom, with large links and the phone number within thumb reach.

   Sections in this file:
     1. CONTENT
     2. NAVBAR
     3. SHEET (phone menu)
   ================================================================== */

import Link from "next/link";
import Button from "@/components/buttons/Button";
import { Logo } from "@/components/ui/brand/Logo";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { NAV_LINKS, SITE } from "@/components/ui/site";
import { useNavbar } from "./useNavbar";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const CTA = { label: "Book a time", href: "/contact#book" };

/* ==================================================================
   2. NAVBAR
   ================================================================== */
export default function Navbar() {
  const nav = useNavbar({ transparentOverHero: true, compactAt: 24, hideOnScroll: false });
  const open = useOpenState();
  const glass = nav.overHero && !nav.menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-site ${nav.hidden ? "-translate-y-[120%]" : ""}`}
      >
        <div className={`wrap transition-[padding] duration-500 ease-site ${nav.compact ? "pt-3" : "pt-5"}`}>
          <nav
            aria-label="Main"
            className={`flex h-16 items-center justify-between gap-4 rounded-control pl-6 pr-2 transition-colors duration-500 ease-site ${
              glass ? "bg-transparent text-white" : "bg-white text-foreground shadow-[0_12px_40px_-18px_rgba(15,30,51,.35)]" // taste-skill-ignore: the sticky bar floats over the page
            }`}
          >
            <Link href="/" onClick={(e) => nav.go(e, "/")} className="text-[26px] leading-none" aria-label="Serekego Dental, home">
              <Logo tone={glass ? "light" : "dark"} />
            </Link>
            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.filter((l) => l.href !== "/").map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={(e) => nav.go(e, l.href)}
                    aria-current={nav.current(l.href)}
                    className={`rounded-control px-4 py-2.5 text-[15px] font-medium transition-colors ${
                      nav.isActive(l.href) ? (glass ? "bg-white/15" : "bg-surface") : glass ? "hover:bg-white/10" : "hover:bg-surface"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3">
              {open && (
                <span className={`hidden items-center gap-2 text-[14px] xl:flex ${glass ? "text-white/85" : "text-muted"}`}>
                  <span className={`size-2.5 rounded-full ${open.open ? "bg-accent" : "bg-current opacity-50"}`} aria-hidden="true" />
                  {open.line}
                </span>
              )}
              <div className="hidden sm:block">
                <Button href={CTA.href} variant={glass ? "light" : "solid"}>
                  {CTA.label}
                </Button>
              </div>
              <button
                type="button"
                onClick={nav.toggleMenu}
                aria-expanded={nav.menuOpen}
                aria-controls="sheet"
                aria-label={nav.menuOpen ? "Close menu" : "Open menu"}
                className={`grid size-12 place-items-center rounded-full lg:hidden ${glass ? "bg-white/15" : "bg-surface"}`}
              >
                <span className="relative block h-3 w-5" aria-hidden="true">
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${nav.menuOpen ? "top-1.5 rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-transform duration-300 ${nav.menuOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
                </span>
              </button>
            </div>
          </nav>
        </div>
      </header>
      <Sheet open={nav.menuOpen} close={() => nav.setMenuOpen(false)} go={nav.go} current={nav.current} />
    </>
  );
}

/* ==================================================================
   3. SHEET (phone menu)
   ================================================================== */
function Sheet({ open, close, go, current }: { open: boolean; close: () => void; go: ReturnType<typeof useNavbar>["go"]; current: ReturnType<typeof useNavbar>["current"] }) {
  return (
    <div className={`fixed inset-0 z-40 transition-[visibility] lg:hidden ${open ? "visible" : "pointer-events-none invisible delay-700"}`} aria-hidden={!open}>
      <button type="button" tabIndex={-1} aria-label="Close menu" onClick={close} className={`absolute inset-0 bg-foreground/50 transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
      <div
        id="sheet"
        role="dialog"
        aria-label="Menu"
        className={`absolute inset-x-2 bottom-2 rounded-[32px] bg-white p-6 pb-8 transition-transform duration-700 ease-site ${open ? "translate-y-0" : "translate-y-[110%]"}`}
      >
        <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-border-strong" aria-hidden="true" />
        <ul className="grid gap-1">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={(e) => go(e, l.href)} aria-current={current(l.href)} tabIndex={open ? 0 : -1} className="f-head flex items-center justify-between rounded-2xl px-3 py-3 text-[30px] font-semibold tracking-[-0.02em] aria-[current]:text-brand">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-3">
          <Button href="/contact#book" variant="solid" size="lg" className="justify-between">
            Book a time
          </Button>
          <a href={`tel:${SITE.phone.tel}`} tabIndex={open ? 0 : -1} className="px-3 text-[17px] text-muted">
            Or call <span className="font-semibold text-foreground">{SITE.phone.display}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
