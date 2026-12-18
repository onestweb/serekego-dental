"use client";

/* ==================================================================
   TIME PICKER (the hero's live booking strip)
   ------------------------------------------------------------------
   <TimePicker />            used in the hero
   <TimePicker tone="dark" />

   The visitor picks a day and a half-hour time, and "Request this
   time" opens WhatsApp with the request written out. Nothing is
   stored or booked by the site: reception confirms the time. Without
   JavaScript the WhatsApp link still opens with a plain greeting.
   ================================================================== */

import { useEffect, useMemo, useState } from "react";
import { SITE, whatsappHref } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";
import { slotsFor } from "@/lib/slots";

type Day = ReturnType<typeof nextOpenDays>[number];

export default function TimePicker({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [days, setDays] = useState<Day[]>([]);
  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const d = nextOpenDays(6).filter((x) => slotsFor(x.iso).length);
    const frame = requestAnimationFrame(() => {
      setDays(d);
      setDay(d[0]?.iso ?? "");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const slots = useMemo(() => (day ? slotsFor(day) : []), [day]);
  const picked = days.find((d) => d.iso === day);
  const text = picked && time ? `Hi ${SITE.name}, I'd like to request a time: ${picked.label} at ${time}. Please confirm if it's free.` : SITE.whatsapp.message;

  const chip = (on: boolean) =>
    `shrink-0 rounded-control px-4 py-2.5 text-[15px] font-medium tnum transition-colors duration-300 ${
      on ? "bg-brand text-white" : tone === "light" ? "bg-surface text-foreground hover:bg-surface-hover" : "bg-white/10 text-white hover:bg-white/20"
    }`;

  return (
    <div className={`rounded-card p-4 sm:p-5 ${tone === "light" ? "bg-white text-foreground" : "bg-white/8 text-white"}`}>
      <div className="flex items-center justify-between gap-4 px-1">
        <p className="text-[15px] font-semibold">Choose your time</p>
        <p className={`text-[13px] ${tone === "light" ? "text-muted" : "text-white/70"}`}>Reception confirms on WhatsApp</p>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Day">
        {days.map((d) => (
          <button key={d.iso} type="button" aria-pressed={d.iso === day} onClick={() => { setDay(d.iso); setTime(""); }} className={chip(d.iso === day)}>
            {d.weekday} {d.short.split(" ")[0]}
          </button>
        ))}
      </div>
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Time">
        {slots.map((s) => (
          <button key={s} type="button" aria-pressed={s === time} onClick={() => setTime(s)} className={chip(s === time)}>
            {s}
          </button>
        ))}
      </div>
      <a
        href={whatsappHref(text)}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-3 flex min-h-14 items-center justify-between rounded-control pl-6 pr-2 text-[16px] font-semibold transition-colors duration-300 ${
          time ? "bg-accent text-foreground hover:bg-accent-hover" : "bg-foreground/90 text-white"
        }`}
      >
        <span>{time && picked ? `Request ${picked.weekday} at ${time}` : "Pick a time, then request it"}</span>
        <span className="grid size-10 place-items-center rounded-full bg-white text-foreground" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </a>
    </div>
  );
}
