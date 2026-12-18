/* ==================================================================
   MOTION PRESET (Serekego Dental)
   ------------------------------------------------------------------
   From the brand: a clock in a circle. Motion is precise and calm,
   like a second hand: headings rise word by word on a crisp curve,
   copy settles with a short lift, and the scroll is firm, not floaty.
   ================================================================== */

export type HeadingStyle = "rise" | "fade" | "blur" | "slide" | "tilt" | "clip" | "none";

export const MOTION = {
  ease: "expo.out",
  css: "cubic-bezier(0.22, 1, 0.36, 1)",
  lerp: 0.11,
  heading: { style: "rise" as HeadingStyle, duration: 1.0, stagger: 0.06 },
  up: { distance: 22, duration: 0.9, stagger: 0.08 },
};
