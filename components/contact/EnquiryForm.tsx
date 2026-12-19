"use client";

/* ==================================================================
   CONTACT DESK + APPOINTMENT ENQUIRY (contact page)
   ------------------------------------------------------------------
   <EnquiryForm />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book a time" button.

   Left: the ways to reach the practice set large over a photo.
   Right: the enquiry form. Fields, in the order reception needs them:
   full name, contact number, email (optional), preferred day,
   preferred contact method, reason, new or existing patient, and
   consent. Sending opens WhatsApp with everything written out; the
   site stores nothing and sends nothing to a server or CRM.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import SectionHeading from "@/components/ui/sectionheading/SectionHeading";
import { SITE, whatsappHref } from "@/components/ui/site";
import { TREATMENTS } from "@/lib/content";
import { nextOpenDays } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Request an appointment";
const TEXT = "Tell us when suits you. Reception replies on WhatsApp or by phone to confirm your time, usually within working hours on the same day.";
const METHODS = ["WhatsApp", "Phone call", "Email"];
const REASONS = ["Check-up", "Toothache or pain", ...TREATMENTS.filter((t) => t.group !== "general").map((t) => t.name), "Something else"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function EnquiryForm() {
  const [days, setDays] = useState<ReturnType<typeof nextOpenDays>>([]);
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const d = nextOpenDays(10);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (v("name").length < 2) return setErr("Please add your full name.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a contact number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    const msg = [
      `Hi ${SITE.name}, I'd like to request an appointment.`,
      `Name: ${v("name")}`,
      `Number: ${v("phone")}`,
      v("email") && `Email: ${v("email")}`,
      `Preferred day: ${v("day") || "Any day"}`,
      `Reply by: ${v("method")}`,
      `Reason: ${v("reason")}`,
      `Patient: ${v("patient")}`,
      v("note") && `Note: ${v("note")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappHref(msg), "_blank", "noopener");
    setSent(true);
  };

  const field = "min-h-14 w-full rounded-2xl bg-white px-4 text-[16px] outline-none ring-2 ring-transparent transition focus:ring-brand";
  const label = "grid gap-2 text-[15px] font-medium";

  return (
    <Reveal id="contact" labelledBy="contact-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="relative min-h-[30rem] overflow-hidden rounded-card text-white">
          <Photo src="/photos/patient-chair-view.jpg" alt="A patient in the dental chair, seen from beside the dentist" className="absolute inset-0 !rounded-none" reveal={false} />
          <div aria-hidden="true" /* taste-skill-ignore: scrim under text on a photo */ className="absolute inset-0 bg-[linear-gradient(to_top,rgba(15,30,51,.95),rgba(15,30,51,.35))]" />
          <div className="relative flex h-full flex-col justify-end gap-6 p-8 sm:p-10">
            <a href={`tel:${SITE.phone.tel}`} className="f-head text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.02em] hover:text-accent">
              {SITE.phone.display}
            </a>
            <dl className="grid gap-3 text-[16px]">
              <div>
                <dt className="text-white/65">WhatsApp</dt>
                <dd>
                  <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="underline decoration-accent decoration-2 underline-offset-4">
                    Message reception
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/65">Email</dt>
                <dd>
                  <a href={`mailto:${SITE.email}`} className="break-all underline decoration-accent decoration-2 underline-offset-4">
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-white/65">Address</dt>
                <dd>{SITE.addressLine}</dd>
              </div>
              <div>
                <dt className="text-white/65">Hours</dt>
                <dd>Mon to Fri 08:00 to 17:00, Sat 08:00 to 12:00</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="rounded-card bg-surface p-6 sm:p-10">
          <SectionHeading id="contact-h" title={TITLE} text={TEXT} />
          {sent ? (
            <div data-up className="mt-10 rounded-card bg-white p-8" role="status">
              <p className="text-[22px] font-semibold">WhatsApp is opening with your request.</p>
              <p className="mt-3 text-[17px]">Tap send, and reception will reply to confirm your time. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-brand underline underline-offset-4">
                Send another request
              </button>
            </div>
          ) : (
            <form data-up onSubmit={onSubmit} noValidate className="mt-10 grid gap-5 sm:grid-cols-2">
              <label className={label}>
                Full name
                <input name="name" autoComplete="name" required className={field} />
              </label>
              <label className={label}>
                Contact number
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={field} />
              </label>
              <label className={`${label} sm:col-span-2`}>
                <span>
                  Email <span className="font-normal text-muted">(optional)</span>
                </span>
                <input name="email" type="email" autoComplete="email" className={field} />
              </label>
              <label className={label}>
                Preferred day
                <select name="day" className={field} defaultValue="">
                  <option value="">Any day</option>
                  {days.map((d) => (
                    <option key={d.iso} value={d.label}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={label}>
                Reason for your visit
                <select name="reason" className={field} defaultValue="Check-up">
                  {REASONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <fieldset className="grid gap-2 sm:col-span-2">
                <legend className="mb-2 text-[15px] font-medium">How should we reply?</legend>
                <div className="flex flex-wrap gap-2">
                  {METHODS.map((m, i) => (
                    <label key={m} className="cursor-pointer">
                      <input type="radio" name="method" value={m} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="block rounded-control bg-white px-5 py-3 text-[15px] font-medium peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand">{m}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <fieldset className="grid gap-2 sm:col-span-2">
                <legend className="mb-2 text-[15px] font-medium">Have you been to us before?</legend>
                <div className="flex flex-wrap gap-2">
                  {["New patient", "Existing patient"].map((m, i) => (
                    <label key={m} className="cursor-pointer">
                      <input type="radio" name="patient" value={m} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="block rounded-control bg-white px-5 py-3 text-[15px] font-medium peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand">{m}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className={`${label} sm:col-span-2`}>
                <span>
                  Anything we should know? <span className="font-normal text-muted">(optional)</span>
                </span>
                <textarea name="note" rows={3} className={`${field} py-3`} />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <label className="flex items-start gap-3 text-[15px] sm:col-span-2">
                <input type="checkbox" name="consent" className="mt-1 size-5 shrink-0 accent-[var(--brand)]" />
                <span>
                  I agree that {SITE.name} may use these details to reply about my appointment, as described in the{" "}
                  <a href="/privacy" className="underline underline-offset-4">
                    privacy policy
                  </a>
                  .
                </span>
              </label>
              {err && (
                <p role="alert" className="font-medium text-red-700 sm:col-span-2">
                  {err}
                </p>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" size="lg">
                  Send my request on WhatsApp
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Reveal>
  );
}
