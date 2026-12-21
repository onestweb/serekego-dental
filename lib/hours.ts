/* ==================================================================
   OPENING HOURS (read from SITE.hours, in the salon's own time zone)
   ------------------------------------------------------------------
   The posters print "Mon-Fri 9am-7pm, Sat 8am-4pm". These helpers
   turn that into one row per weekday and a line with today's hours,
   always worked out in South African time, whatever the visitor's
   clock says.
   ================================================================== */

import { SITE } from "@/components/ui/site";

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const toMin = (t?: string) => (t ? Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5)) : 0);

/** "09:00" → "9am", "19:00" → "7pm" */
export const ampm = (t: string) => {
  const h = Number(t.slice(0, 2));
  const m = t.slice(3, 5);
  return `${h % 12 || 12}${m === "00" ? "" : `:${m}`}${h < 12 ? "am" : "pm"}`;
};

function rowFor(dayIndex: number) {
  // dayIndex 0 = Monday
  const label = dayIndex < 5 ? "Mon-Fri" : dayIndex === 5 ? "Sat" : "Sun";
  const h = SITE.hours.find((x) => x.days === label);
  if (!h || h.closed || !h.open || !h.close) return { closed: true as const };
  return { closed: false as const, open: h.open, close: h.close };
}

export const WEEK = DAYS.map((day, i) => ({ day, ...rowFor(i) }));

/** Now in Johannesburg: weekday (0 = Monday) and minutes since midnight. */
export function salonNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Johannesburg", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenState = { open: boolean; line: string; today: number };

export function openState(date = new Date()): OpenState {
  const { day, minutes } = salonNow(date);
  const today = WEEK[day];
  // The hours are samples until the practice confirms them, so this states today's hours and never claims "open now".
  if (today.closed) return { open: false, line: "Closed today", today: day };
  return { open: minutes >= toMin(today.open) && minutes < toMin(today.close), line: `Hours today: ${today.open} to ${today.close}`, today: day };
}

/** The next n days the salon is open, from today, for the booking day picker. */
export function nextOpenDays(n = 12, from = new Date()) {
  const out: { iso: string; label: string; short: string; weekday: string }[] = [];
  const d = new Date(from);
  for (let i = 0; out.length < n && i < 30; i++) {
    const { day } = salonNow(d);
    if (!WEEK[day].closed) {
      const iso = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(d);
      const label = new Intl.DateTimeFormat("en-ZA", { timeZone: "Africa/Johannesburg", weekday: "long", day: "numeric", month: "long" }).format(d);
      const short = new Intl.DateTimeFormat("en-ZA", { timeZone: "Africa/Johannesburg", day: "numeric", month: "short" }).format(d);
      const weekday = new Intl.DateTimeFormat("en-ZA", { timeZone: "Africa/Johannesburg", weekday: "short" }).format(d);
      out.push({ iso, label: i === 0 ? `Today, ${label}` : i === 1 ? `Tomorrow, ${label}` : label, short, weekday: i === 0 ? "Today" : weekday });
    }
    d.setDate(d.getDate() + 1);
  }
  return out;
}
