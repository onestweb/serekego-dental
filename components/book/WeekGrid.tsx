"use client";

/* ==================================================================
   BOOK A TIME (book page)
   ------------------------------------------------------------------
   <WeekGrid />  id="contact" (the assistant steps aside over it), with
   an anchor at #book for every "Book" button on the site.

   The practice's promise, made literal: the next five open days as
   columns and the half-hours of each day as rows, like a diary. Tap a
   time and it turns mint; the line under the diary says what you've
   asked for in plain words. Then name, number, reason and consent, and
   the request opens on WhatsApp for reception to confirm. Times
   already past today are left out. Nothing is stored or sent to a
   server or CRM.

   TO CONFIRM: the diary shows requests, not live availability; the
   practice confirms each time.
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { nextOpenDays, salonNow, WEEK } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
type Day = ReturnType<typeof nextOpenDays>[number];
const REASONS = ["Check-up", "Toothache", "Filling", "Extraction", "Clean", "Something else"];
const WD: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function WeekGrid() {
  const [days, setDays] = useState<Day[]>([]);
  const [now, setNow] = useState<{ iso: string; min: number } | null>(null);
  const [pick, setPick] = useState<{ iso: string; label: string; m: number } | null>(null);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  // Tell the appointment card on this page which time was picked
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("slot-pick", { detail: pick ? { day: pick.label, time: hm(pick.m) } : null }));
  }, [pick]);
  useEffect(() => {
    const f = requestAnimationFrame(() => {
      setDays(nextOpenDays(5));
      setNow({ iso: new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(new Date()), min: salonNow().minutes });
    });
    return () => cancelAnimationFrame(f);
  }, []);

  const cols = days.map((d) => {
    const w = WEEK[WD[d.weekday.slice(0, 3)] ?? 0];
    const slots: number[] = [];
    if (!w.closed) for (let m = toMin(w.open); m + 30 <= toMin(w.close); m += 30) slots.push(m);
    return { d, slots };
  });
  const allSlots = Array.from(new Set(cols.flatMap((c) => c.slots))).sort((a, b) => a - b);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (!pick) return setErr("Tap a time in the diary first.");
    if (v("name").length < 2) return setErr("Please add your name.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    openWhatsApp([`Hi Serekego Dental, I'd like to book ${pick.label} at ${hm(pick.m)}.`, `For: ${v("reason")}`, `Name: ${v("name")}`, `Number: ${v("phone")}`, `I'm ${v("patient")}.`]);
    setSent(true);
  };

  return (
    <section id="contact" aria-labelledby="diary-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="diary-h" className="text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
            Pick your time
          </h2>
          <p className="max-w-sm text-[17px] text-muted">Tap a time. Reception confirms it, or offers the closest one.</p>
        </div>

        <div className="mt-10 overflow-x-auto overscroll-x-contain rounded-[24px] bg-surface p-3 sm:p-5" data-lenis-prevent>
          <table className="w-full border-separate border-spacing-1 sm:min-w-[40rem] sm:border-spacing-1.5">
            <caption className="sr-only">Times you can ask for over the next five open days</caption>
            <thead>
              <tr>
                <th className="w-12 sm:w-16" />
                {cols.map(({ d }) => (
                  <th key={d.iso} scope="col" className="pb-2 text-left text-[13px] font-semibold sm:text-[15px]">
                    <span className="block text-muted">{d.weekday}</span>
                    <span className="block text-[15px] sm:text-[19px]">{d.short}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {allSlots.map((m) => (
                <tr key={m}>
                  <th scope="row" className="tnum pr-1 text-left text-[13px] font-medium text-muted sm:pr-2 sm:text-[14px]">
                    {hm(m)}
                  </th>
                  {cols.map(({ d, slots }) => {
                    const has = slots.includes(m);
                    const past = now?.iso === d.iso && m < now.min + 30;
                    const on = pick?.iso === d.iso && pick.m === m;
                    if (!has) return <td key={d.iso} />;
                    return (
                      <td key={d.iso}>
                        <button type="button" disabled={past} aria-pressed={on} aria-label={`${d.label} at ${hm(m)}`} onClick={() => setPick(on ? null : { iso: d.iso, label: d.label, m })} className={`h-11 w-full rounded-[10px] text-[14px] font-semibold transition-colors ${past ? "cursor-not-allowed bg-transparent text-muted/40" : on ? "bg-accent text-header-background" : "bg-white hover:bg-brand-light"}`}>
                          {past ? "" : on ? "Yours" : ""}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sent ? (
          <div className="mt-8 rounded-[24px] bg-header-background p-8 text-white sm:p-12" role="status">
            <p className="text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold">WhatsApp is opening with your time.</p>
            <p className="mt-4 text-[18px] text-white/85">Tap send and reception will confirm. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 font-semibold text-accent underline underline-offset-4">
              Change it
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-5 rounded-[24px] bg-header-background p-6 text-white sm:grid-cols-2 sm:p-10">
            <p className="text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-[1.25] sm:col-span-2" aria-live="polite">
              {pick ? (
                <>
                  {pick.label}, <span className="text-accent">{hm(pick.m)}</span>
                </>
              ) : (
                "No time picked yet"
              )}
            </p>
            <label className="grid gap-2 text-[16px] font-medium">
              Your name
              <input name="name" autoComplete="name" className="min-h-14 rounded-[14px] bg-white px-4 text-foreground outline-none focus:ring-2 focus:ring-accent" />
            </label>
            <label className="grid gap-2 text-[16px] font-medium">
              Contact number
              <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className="min-h-14 rounded-[14px] bg-white px-4 text-foreground outline-none focus:ring-2 focus:ring-accent" />
            </label>
            <label className="grid gap-2 text-[16px] font-medium">
              What for
              <select name="reason" defaultValue="Check-up" className="min-h-14 rounded-[14px] bg-white px-4 text-foreground outline-none focus:ring-2 focus:ring-accent">
                {REASONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </label>
            <label className="grid gap-2 text-[16px] font-medium">
              New or existing patient
              <select name="patient" defaultValue="a new patient" className="min-h-14 rounded-[14px] bg-white px-4 text-foreground outline-none focus:ring-2 focus:ring-accent">
                <option>a new patient</option>
                <option>an existing patient</option>
              </select>
            </label>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] sm:col-span-2">
              <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--accent)]" />
              <span>
                {SITE.name} may use these details to reply about my appointment, as the{" "}
                <a href="/privacy" className="underline underline-offset-4">
                  privacy policy
                </a>{" "}
                describes.
              </span>
            </label>
            {err && (
              <p role="alert" className="font-semibold text-[#ffd0c2] sm:col-span-2">
                {err}
              </p>
            )}
            <div className="sm:col-span-2">
              <Button type="submit" variant="mint" size="lg">
                Request this time on WhatsApp
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
