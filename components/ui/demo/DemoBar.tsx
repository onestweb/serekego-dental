/* ==================================================================
   DEMO BAR (one line at the very top of every page)
   ------------------------------------------------------------------
   <DemoBar />, rendered inside the fixed header (Navbar.tsx).

   This site is a concept made for the practice, so it says so in one
   place instead of marking every sample detail on the page. It goes
   away by itself once SITE.verified is true (components/ui/site.ts).
   ================================================================== */

import { SITE } from "@/components/ui/site";

export default function DemoBar() {
  if (SITE.verified) return null;
  return (
    <p role="note" className="bg-foreground px-4 py-1.5 text-center text-[12px] font-medium leading-4 text-background sm:text-[13px]">
      Demo website. Details are samples, not yet confirmed.
    </p>
  );
}
