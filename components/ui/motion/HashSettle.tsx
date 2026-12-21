"use client";

/* ==================================================================
   HASH SETTLE (links like /#book from another page)
   ------------------------------------------------------------------
   Rendered once in app/layout.tsx.

   Pinned sections add height to the page a moment after it loads, so
   the browser's own jump to #book lands too high. This jumps to the
   section again once the pins are in place, and stops at the first
   touch, wheel or key so it never fights the visitor.
   ================================================================== */

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLenis } from "./motion";

export default function HashSettle() {
  const pathname = usePathname();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const jump = () => {
      const el = document.getElementById(id);
      if (!el) return;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(el, { immediate: true, force: true });
      else el.scrollIntoView();
    };
    const timers = [250, 700, 1400].map((t) => setTimeout(jump, t));
    const stop = () => timers.forEach(clearTimeout);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    events.forEach((e) => window.addEventListener(e, stop, { passive: true, once: true }));
    return () => {
      stop();
      events.forEach((e) => window.removeEventListener(e, stop));
    };
  }, [pathname]);
  return null;
}
