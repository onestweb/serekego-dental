/* ==================================================================
   PHOTO CREDIT (goes with Compare)
   ------------------------------------------------------------------
   <Credit item={CASES[0]} className="text-muted" />

   Says whose case the photos show. The licence of the photos (CC BY
   4.0) asks for the authors, a link and a note that they were cropped,
   so keep this line for as long as the photos are used.
   ================================================================== */

import type { Case } from "@/lib/samples";

export default function Credit({ item, className = "" }: { item: Case; className?: string }) {
  return (
    <p className={`text-[14px] leading-[1.5] ${className}`}>
      Sample photos, not patients of this practice.{" "}
      <a href={item.credit.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
        {item.credit.by}
      </a>
      , CC BY 4.0, cropped.
    </p>
  );
}
