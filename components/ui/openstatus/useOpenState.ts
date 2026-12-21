"use client";

/* ==================================================================
   useOpenState: today's hours as a line, from SITE.hours
   ------------------------------------------------------------------
   Worked out in the browser only (the static page can't know the
   time), refreshed every minute. null until then, so nothing flashes
   a wrong status.
   ================================================================== */

import { useEffect, useState } from "react";
import { openState, type OpenState } from "@/lib/hours";

export function useOpenState() {
  const [state, setState] = useState<OpenState | null>(null);
  useEffect(() => {
    const tick = () => setState(openState());
    const frame = requestAnimationFrame(tick);
    const id = setInterval(tick, 60_000);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(id);
    };
  }, []);
  return state;
}
