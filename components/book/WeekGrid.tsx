"use client";

/* ==================================================================
   BOOK A TIME (book page)
   ------------------------------------------------------------------
   <WeekGrid />  id="contact" (the assistant steps aside over it), with
   an anchor at #book for every "Book" button on the site.

   Less is more: one calm card with three quick choices, each a row
   of chips. Which day (the next five open days), what time suits
   (morning, midday or afternoon, only the ones still open that day)
   and what it's for. Then name, number and consent, and the request
   opens on WhatsApp for reception to confirm the exact time. Nothing
   is stored or sent to a server or CRM.

   TO CONFIRM: these are requests, not live availability; reception
   confirms each one.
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
const REASONS = ["Check-up", "Not sure, assessment please", "Toothache", "Broken tooth", "Missing teeth", "Clean", "Something else"];
const PARTS = [
  { id: "Morning", from: 8 * 60, to: 11 * 60 },
  { id: "Midday", from: 11 * 60, to: 13.5 * 60 },
  { id: "Afternoon", from: 13.5 * 60, to: 17 * 60 },
];
/** 0 = Monday, from an ISO date. */
const weekIndex = (iso: string) => (new Date(`${iso}T12:00:00Z`).getUTCDay() + 6) % 7;
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m % 60)).padStart(2, "0")}`;

/* ==================================================================
   2. SECTION
   ================================================================== */
function Chips({ label, items, value, onPick }: { label: string; items: { id: string; text: string; sub?: string }[]; value: string; onPick: (id: string) => void }) {
  return (
    <fieldset>
      <legend className="text-[15px] font-semibold text-muted">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((it) => {
          const on = value === it.id;
          return (
            <button key={it.id} type="button" aria-pressed={on} onClick={() => onPick(it.id)} className={`min-h-12 rounded-full px-5 text-left text-[16px] font-semibold transition-colors duration-200 ${on ? "bg-brand text-white" : "bg-white text-foreground hover:bg-brand-light"}`}>
              {it.text}
              {it.sub && <span className={`ml-2 text-[14px] font-medium ${on ? "text-white/75" : "text-muted"}`}>{it.sub}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function WeekGrid() {
  const [days, setDays] = useState<Day[]>([]);
  const [now, setNow] = useState<{ iso: string; min: number } | null>(null);
  const [day, setDay] = useState("");
  const [part, setPart] = useState("");
  const [reason, setReason] = useState("Check-up");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const f = requestAnimationFrame(() => {
      const list = nextOpenDays(5);
      setDays(list);
      setNow({ iso: new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(new Date()), min: salonNow().minutes });
      setDay(list[0]?.iso ?? "");
    });
    return () => cancelAnimationFrame(f);
  }, []);

  const picked = days.find((d) => d.iso === day);
  // the parts of the chosen day that are open and not already over
  const parts = (() => {
    if (!picked) return [];
    const w = WEEK[weekIndex(picked.iso)];
    if (w.closed || !w.open || !w.close) return [];
    const open = toMin(w.open), close = toMin(w.close);
    const earliest = now?.iso === picked.iso ? now.min + 30 : 0;
    return PARTS.map((p) => ({ ...p, from: Math.max(p.from, open, earliest), to: Math.min(p.to, close) })).filter((p) => p.to - p.from >= 30);
  })();
  const partOk = parts.some((p) => p.id === part);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (!picked || !partOk) return setErr("Pick a day and a time of day first.");
    if (v("name").length < 2) return setErr("Please add your name.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    const p = parts.find((x) => x.id === part)!;
    openWhatsApp([`Hi ${SITE.name}, I'd like to request an appointment: ${picked.label}, ${part.toLowerCase()} (${hm(p.from)} to ${hm(p.to)}).`, `For: ${reason}`, `Name: ${v("name")}`, `Number: ${v("phone")}`]);
    setSent(true);
  };

  return (
    <section id="contact" aria-labelledby="book-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap max-w-[52rem]">
        <h2 id="book-h" className="text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
          Request an appointment
        </h2>
        <p className="mt-3 max-w-md text-[17px] text-muted">Choose a day and a part of the day. Your appointment is set once reception replies with a confirmed time.</p>

        {sent ? (
          <div className="mt-10 rounded-[28px] bg-surface p-8 sm:p-12" role="status">
            <p className="text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold">WhatsApp is opening with your request.</p>
            <p className="mt-3 text-[17px] text-muted">Tap send and reception will confirm your time. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 font-semibold text-brand underline underline-offset-4">
              Change it
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-8 rounded-[28px] bg-surface p-6 sm:p-10">
            <Chips label="1. Which day?" items={days.map((d) => ({ id: d.iso, text: d.weekday, sub: d.short }))} value={day} onPick={(id) => { setDay(id); setPart(""); }} />
            <Chips label="2. What time suits you?" items={parts.map((p) => ({ id: p.id, text: p.id, sub: `${hm(p.from)}–${hm(p.to)}` }))} value={part} onPick={setPart} />
            {picked && parts.length === 0 && <p className="-mt-4 text-[15px] text-muted">No times left that day. Pick another day.</p>}
            <Chips label="3. What is it for?" items={REASONS.map((r) => ({ id: r, text: r }))} value={reason} onPick={setReason} />

            <div className="grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
              <label className="grid gap-2 text-[15px] font-semibold text-muted">
                Your name
                <input name="name" autoComplete="name" className="min-h-14 rounded-[14px] bg-white px-4 text-[16px] font-normal text-foreground outline-none focus:ring-2 focus:ring-brand" />
              </label>
              <label className="grid gap-2 text-[15px] font-semibold text-muted">
                Contact number
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className="min-h-14 rounded-[14px] bg-white px-4 text-[16px] font-normal text-foreground outline-none focus:ring-2 focus:ring-brand" />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] sm:col-span-2">
                <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--brand)]" />
                <span>
                  {SITE.name} may use these details to reply about my appointment, as the{" "}
                  <a href="/privacy" className="underline underline-offset-4">
                    privacy policy
                  </a>{" "}
                  describes.
                </span>
              </label>
            </div>
            {err && (
              <p role="alert" className="-mt-2 font-semibold text-[#b3261e]">
                {err}
              </p>
            )}
            <div>
              <Button type="submit" size="lg">
                Send on WhatsApp
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
