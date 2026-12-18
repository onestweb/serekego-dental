/* ==================================================================
   SLOTS (half-hour times inside the opening hours)
   ------------------------------------------------------------------
   slotsFor("2026-12-21") -> ["08:00", "08:30", ...]
   Today drops the times that have already passed (plus 30 minutes),
   always in South African time. These are times to REQUEST: the
   practice confirms on WhatsApp, nothing is booked by the site.
   ================================================================== */

import { WEEK, salonNow } from "@/lib/hours";

const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function slotsFor(iso: string, now = new Date()) {
  const day = salonNow(new Date(`${iso}T12:00:00+02:00`)).day;
  const w = WEEK[day];
  if (w.closed) return [];
  const todayIso = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(now);
  const earliest = iso === todayIso ? salonNow(now).minutes + 30 : 0;
  const out: string[] = [];
  for (let m = toMin(w.open); m <= toMin(w.close) - 30; m += 30) if (m >= earliest) out.push(toTime(m));
  return out;
}
